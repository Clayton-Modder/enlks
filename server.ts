import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { fileURLToPath } from "url";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret";

// JSON Storage Paths
const USERS_FILE = path.join(__dirname, "contasr.json");
const LINKS_FILE = path.join(__dirname, "contas.json");
const CLICKS_FILE = path.join(__dirname, "clicks.json");
const WITHDRAWALS_FILE = path.join(__dirname, "withdrawals.json");
const SETTINGS_FILE = path.join(__dirname, "settings.json");

// Helper to initialize JSON files
const initStorage = () => {
  if (!fs.existsSync(USERS_FILE)) fs.writeFileSync(USERS_FILE, JSON.stringify([]));
  if (!fs.existsSync(LINKS_FILE)) fs.writeFileSync(LINKS_FILE, JSON.stringify([]));
  if (!fs.existsSync(CLICKS_FILE)) fs.writeFileSync(CLICKS_FILE, JSON.stringify([]));
  if (!fs.existsSync(WITHDRAWALS_FILE)) fs.writeFileSync(WITHDRAWALS_FILE, JSON.stringify([]));
  if (!fs.existsSync(SETTINGS_FILE)) {
    fs.writeFileSync(SETTINGS_FILE, JSON.stringify({
      rpm_global: "1.50",
      monetization_enabled: "1"
    }));
  }
};

initStorage();

// Data Access Helpers
const getData = (file: string) => JSON.parse(fs.readFileSync(file, "utf-8"));
const saveData = (file: string, data: any) => fs.writeFileSync(file, JSON.stringify(data, null, 2));

// Helper for JWT
const generateToken = (user: any) => {
  return jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
};

const authenticate = (req: any, res: any, next: any) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (e) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

async function startServer() {
  const app = express();
  app.use(express.json());

  // --- AUTH ROUTES ---
  app.post("/api/auth/register", async (req, res) => {
    const { name, email, password } = req.body;
    const users = getData(USERS_FILE);
    
    if (users.find((u: any) => u.email === email)) {
      return res.status(400).json({ error: "Email already exists" });
    }

    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = {
        id: Date.now(),
        name,
        email,
        password: hashedPassword,
        role: 'client',
        balance: 0.0,
        plan: 'free',
        status: 'active',
        created_at: new Date().toISOString()
      };
      
      users.push(newUser);
      saveData(USERS_FILE, users);
      
      const { password: _, ...userWithoutPassword } = newUser;
      res.json({ user: userWithoutPassword, token: generateToken(newUser) });
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    const { email, password } = req.body;
    const users = getData(USERS_FILE);
    const user = users.find((u: any) => u.email === email);
    
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    
    const { password: _, ...userWithoutPassword } = user;
    res.json({ user: userWithoutPassword, token: generateToken(user) });
  });

  app.get("/api/auth/me", authenticate, (req: any, res) => {
    const users = getData(USERS_FILE);
    const user = users.find((u: any) => u.id == req.user.id);
    if (!user) return res.status(404).json({ error: "User not found" });
    
    const { password: _, ...userWithoutPassword } = user;
    res.json(userWithoutPassword);
  });

  app.put("/api/auth/profile", authenticate, (req: any, res) => {
    const { name, email, payment_info } = req.body;
    const users = getData(USERS_FILE);
    const index = users.findIndex((u: any) => u.id == req.user.id);
    
    if (index === -1) return res.status(404).json({ error: "User not found" });
    
    // Check if email is already taken by another user
    if (email && email !== users[index].email) {
      if (users.find((u: any) => u.email === email)) {
        return res.status(400).json({ error: "Email already in use" });
      }
      users[index].email = email;
    }
    
    if (name) users[index].name = name;
    if (payment_info !== undefined) users[index].payment_info = payment_info;
    
    saveData(USERS_FILE, users);
    const { password: _, ...userWithoutPassword } = users[index];
    res.json(userWithoutPassword);
  });

  app.put("/api/auth/password", authenticate, async (req: any, res) => {
    const { currentPassword, newPassword } = req.body;
    const users = getData(USERS_FILE);
    const index = users.findIndex((u: any) => u.id == req.user.id);
    
    if (index === -1) return res.status(404).json({ error: "User not found" });
    
    if (!(await bcrypt.compare(currentPassword, users[index].password))) {
      return res.status(401).json({ error: "Senha atual incorreta" });
    }
    
    users[index].password = await bcrypt.hash(newPassword, 10);
    saveData(USERS_FILE, users);
    res.json({ success: true });
  });

  // --- LINK ROUTES ---
  app.post("/api/links", authenticate, (req: any, res) => {
    const { original_url } = req.body;
    const hash = Math.random().toString(36).substring(2, 8);
    const links = getData(LINKS_FILE);
    
    const newLink = {
      id: Date.now(),
      user_id: req.user.id,
      original_url,
      hash,
      status: 'active',
      cliques: 0,
      receita_total: 0.0,
      created_at: new Date().toISOString()
    };
    
    links.push(newLink);
    saveData(LINKS_FILE, links);
    res.json({ hash });
  });

  app.get("/api/links", authenticate, (req: any, res) => {
    const links = getData(LINKS_FILE);
    const userLinks = links.filter((l: any) => l.user_id == req.user.id)
      .sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    res.json(userLinks);
  });

  app.put("/api/links/:id", authenticate, (req: any, res) => {
    const { original_url } = req.body;
    const links = getData(LINKS_FILE);
    const linkId = String(req.params.id);
    const userId = String(req.user.id);
    
    const index = links.findIndex((l: any) => 
      String(l.id) === linkId && 
      (String(l.user_id) === userId || req.user.role === 'admin')
    );
    
    if (index === -1) {
      return res.status(404).json({ error: "Link não encontrado ou permissão negada." });
    }
    
    links[index].original_url = original_url;
    saveData(LINKS_FILE, links);
    res.json(links[index]);
  });

  app.patch("/api/links/:id/archive", authenticate, (req: any, res) => {
    const links = getData(LINKS_FILE);
    const linkId = String(req.params.id);
    const userId = String(req.user.id);
    
    const index = links.findIndex((l: any) => 
      String(l.id) === linkId && 
      (String(l.user_id) === userId || req.user.role === 'admin')
    );
    
    if (index === -1) {
      return res.status(404).json({ error: "Link não encontrado ou permissão negada." });
    }
    
    links[index].status = links[index].status === 'archived' ? 'active' : 'archived';
    saveData(LINKS_FILE, links);
    res.json(links[index]);
  });

  app.delete("/api/links/:id", authenticate, (req: any, res) => {
    const links = getData(LINKS_FILE);
    const linkId = String(req.params.id);
    const userId = String(req.user.id);
    
    const initialLength = links.length;
    const filteredLinks = links.filter((l: any) => 
      !(String(l.id) === linkId && (String(l.user_id) === userId || req.user.role === 'admin'))
    );
    
    if (initialLength === filteredLinks.length) {
      return res.status(404).json({ error: "Link não encontrado ou permissão negada." });
    }
    
    saveData(LINKS_FILE, filteredLinks);
    res.json({ success: true });
  });

  app.get("/api/stats/clicks", authenticate, (req: any, res) => {
    const links = getData(LINKS_FILE);
    const userLinks = links.filter((l: any) => l.user_id == req.user.id);
    const userLinkIds = userLinks.map((l: any) => l.id);
    
    const clicks = getData(CLICKS_FILE);
    const userClicks = clicks.filter((c: any) => userLinkIds.includes(c.link_id));
    
    // Group by day for the last 7 days
    const stats: any[] = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      const count = userClicks.filter((c: any) => c.created_at.startsWith(dateStr)).length;
      
      const dayNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
      stats.push({
        name: dayNames[date.getDay()],
        value: count,
        fullDate: dateStr
      });
    }
    
    res.json(stats);
  });

  app.get("/api/stats/recent-clicks", authenticate, (req: any, res) => {
    const links = getData(LINKS_FILE);
    const userLinks = links.filter((l: any) => l.user_id == req.user.id);
    const userLinkIds = userLinks.map((l: any) => l.id);
    
    const clicks = getData(CLICKS_FILE);
    const userClicks = clicks.filter((c: any) => userLinkIds.includes(c.link_id))
      .sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, 10)
      .map((c: any) => {
        const link = userLinks.find((l: any) => l.id == c.link_id);
        return {
          ...c,
          hash: link?.hash,
          original_url: link?.original_url
        };
      });
    
    res.json(userClicks);
  });
  app.get("/api/l/:hash", (req, res) => {
    const links = getData(LINKS_FILE);
    const link = links.find((l: any) => l.hash === req.params.hash && l.status === 'active');
    if (!link) return res.status(404).json({ error: "Link not found" });
    res.json(link);
  });

  app.post("/api/l/:hash/click", async (req, res) => {
    const links = getData(LINKS_FILE);
    const linkIndex = links.findIndex((l: any) => l.hash === req.params.hash);
    if (linkIndex === -1) return res.status(404).json({ error: "Link not found" });

    const link = links[linkIndex];
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    const ua = req.headers['user-agent'];
    
    const clicks = getData(CLICKS_FILE);
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    
    const recentClick = clicks.find((c: any) => 
      c.link_id == link.id && 
      c.ip === ip && 
      new Date(c.created_at) > oneDayAgo
    );
    
    let revenue = 0;
    let isValid = 1;

    if (recentClick) {
      isValid = 0;
    } else {
      const settings = getData(SETTINGS_FILE);
      const rpm = parseFloat(settings.rpm_global);
      revenue = rpm / 1000;
    }

    const newClick = {
      id: Date.now(),
      link_id: link.id,
      ip,
      user_agent: ua,
      is_valid: isValid,
      revenue,
      created_at: new Date().toISOString()
    };

    clicks.push(newClick);
    saveData(CLICKS_FILE, clicks);

    if (isValid) {
      links[linkIndex].cliques += 1;
      links[linkIndex].receita_total += revenue;
      saveData(LINKS_FILE, links);

      const users = getData(USERS_FILE);
      const userIndex = users.findIndex((u: any) => u.id == link.user_id);
      if (userIndex !== -1) {
        users[userIndex].balance += revenue;
        saveData(USERS_FILE, users);
      }
    }

    res.json({ success: true });
  });

  // --- ADMIN/STAFF ROUTES ---
  app.get("/api/admin/stats", authenticate, (req: any, res) => {
    if (req.user.role === 'client') return res.status(403).json({ error: "Forbidden" });
    
    const links = getData(LINKS_FILE);
    const users = getData(USERS_FILE);
    const clicks = getData(CLICKS_FILE);
    const withdrawals = getData(WITHDRAWALS_FILE);

    const stats = {
      total_links: links.length,
      total_users: users.length,
      total_clicks: clicks.length,
      pending_withdrawals: withdrawals.filter((w: any) => w.status === 'pending').length,
    };
    res.json(stats);
  });

  app.get("/api/admin/withdrawals", authenticate, (req: any, res) => {
    if (req.user.role !== 'admin') return res.status(403).json({ error: "Forbidden" });
    
    const withdrawals = getData(WITHDRAWALS_FILE);
    const users = getData(USERS_FILE);
    
    const result = withdrawals.map((w: any) => {
      const user = users.find((u: any) => u.id == w.user_id);
      return {
        ...w,
        user_name: user?.name,
        user_email: user?.email
      };
    }).sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    
    res.json(result);
  });

  app.post("/api/admin/withdrawals/:id/approve", authenticate, (req: any, res) => {
    if (req.user.role !== 'admin') return res.status(403).json({ error: "Forbidden" });
    
    const withdrawals = getData(WITHDRAWALS_FILE);
    const index = withdrawals.findIndex((w: any) => w.id == req.params.id);
    if (index !== -1) {
      withdrawals[index].status = 'approved';
      saveData(WITHDRAWALS_FILE, withdrawals);
    }
    res.json({ success: true });
  });

  app.get("/api/admin/settings", authenticate, (req: any, res) => {
    if (req.user.role !== 'admin') return res.status(403).json({ error: "Forbidden" });
    res.json(getData(SETTINGS_FILE));
  });

  app.put("/api/admin/settings", authenticate, (req: any, res) => {
    if (req.user.role !== 'admin') return res.status(403).json({ error: "Forbidden" });
    saveData(SETTINGS_FILE, req.body);
    res.json({ success: true });
  });

  // --- USER WITHDRAWAL ---
  app.get("/api/withdrawals", authenticate, (req: any, res) => {
    const withdrawals = getData(WITHDRAWALS_FILE);
    const userWithdrawals = withdrawals.filter((w: any) => w.user_id == req.user.id)
      .sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    res.json(userWithdrawals);
  });

  app.post("/api/withdrawals", authenticate, (req: any, res) => {
    const { amount } = req.body;
    const users = getData(USERS_FILE);
    const userIndex = users.findIndex((u: any) => u.id == req.user.id);
    
    if (userIndex === -1 || users[userIndex].balance < amount) {
      return res.status(400).json({ error: "Insufficient balance" });
    }
    
    users[userIndex].balance -= amount;
    saveData(USERS_FILE, users);
    
    const withdrawals = getData(WITHDRAWALS_FILE);
    withdrawals.push({
      id: Date.now(),
      user_id: req.user.id,
      amount,
      status: 'pending',
      created_at: new Date().toISOString()
    });
    saveData(WITHDRAWALS_FILE, withdrawals);
    
    res.json({ success: true });
  });

  // --- BLOGGER INTEGRATION ---
  app.get("/api/integration/enc.json", (req, res) => {
    const links = getData(LINKS_FILE);
    const activeLinks = links.filter((l: any) => l.status === 'active').slice(0, 100);
    const result: any = {};
    activeLinks.forEach((l: any, index: number) => {
      result[`page_${index + 1}`] = l.hash;
    });
    res.json(result);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  const PORT = 3000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
