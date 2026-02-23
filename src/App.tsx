import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useParams, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Link as LinkIcon, 
  BarChart3, 
  Wallet, 
  Settings, 
  LogOut, 
  Plus, 
  ExternalLink, 
  Shield, 
  Users,
  CheckCircle2,
  Clock,
  TrendingUp,
  ArrowRight,
  Menu,
  X,
  Copy,
  Check,
  Archive,
  Trash2,
  Edit2
} from 'lucide-react';
import { useAuthStore } from './store';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import type { User, Link as LinkType, Withdrawal } from './types';

// --- COMPONENTS ---

const Navbar = () => {
  const { user, logout } = useAuthStore();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <LinkIcon className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight">LinkMonetize</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/#features" className="text-sm text-gray-400 hover:text-white transition-colors">Recursos</Link>
            <Link to="/#pricing" className="text-sm text-gray-400 hover:text-white transition-colors">Planos</Link>
            {user ? (
              <Link to="/dashboard" className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all">
                Dashboard
              </Link>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-sm text-gray-400 hover:text-white transition-colors">Login</Link>
                <Link to="/register" className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all">
                  Começar Grátis
                </Link>
              </div>
            )}
          </div>

          <button className="md:hidden text-gray-400" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </nav>
  );
};

const Sidebar = () => {
  const { user, logout } = useAuthStore();
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: LinkIcon, label: 'Meus Links', path: '/dashboard/links' },
    { icon: Wallet, label: 'Financeiro', path: '/dashboard/finance' },
    { icon: TrendingUp, label: 'Ferramentas', path: '/dashboard/tools' },
    { icon: Users, label: 'Indicações', path: '/dashboard/referrals' },
    { icon: CheckCircle2, label: 'Suporte', path: '/dashboard/support' },
    { icon: Settings, label: 'Configurações', path: '/dashboard/settings' },
  ];

  if (user?.role === 'admin' || user?.role === 'staff') {
    menuItems.push({ icon: Shield, label: 'Staff Panel', path: '/staff' });
  }

  if (user?.role === 'admin') {
    menuItems.push({ icon: Users, label: 'Admin Panel', path: '/admin' });
  }

  return (
    <div className="w-64 border-r border-white/5 h-screen sticky top-0 flex flex-col pt-20 pb-6 px-4">
      <div className="flex-1 space-y-1">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
              location.pathname === item.path 
                ? 'bg-emerald-500/10 text-emerald-500' 
                : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </div>
      <button 
        onClick={() => { logout(); navigate('/'); }}
        className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-red-500/10 hover:text-red-500 transition-colors mt-auto"
      >
        <LogOut className="w-5 h-5" />
        <span className="font-medium">Sair</span>
      </button>
    </div>
  );
};

// --- PAGES ---

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-500 text-sm font-medium border border-emerald-500/20 mb-6 inline-block">
              O encurtador que paga você
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">
              Transforme seus links <br /> em receita passiva.
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
              Encurte links, compartilhe e ganhe dinheiro por cada clique. A plataforma mais completa para criadores de conteúdo e publishers.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register" className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2">
                Começar Agora <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/#pricing" className="w-full sm:w-auto glass hover:bg-white/5 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all">
                Ver Planos
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-20 relative"
          >
            <div className="absolute inset-0 bg-emerald-500/20 blur-[120px] -z-10 rounded-full" />
            <img 
              src="https://picsum.photos/seed/dashboard/1200/600" 
              alt="Dashboard Preview" 
              className="rounded-2xl border border-white/10 shadow-2xl mx-auto"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold mb-1">+10M</div>
            <div className="text-gray-500 text-sm uppercase tracking-wider">Cliques Totais</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-1">$1.50</div>
            <div className="text-gray-500 text-sm uppercase tracking-wider">RPM Médio</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-1">+50k</div>
            <div className="text-gray-500 text-sm uppercase tracking-wider">Usuários Ativos</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-1">$250k</div>
            <div className="text-gray-500 text-sm uppercase tracking-wider">Pagos aos Membros</div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Planos Simples e Transparentes</h2>
            <p className="text-gray-400">Escolha o plano que melhor se adapta às suas necessidades.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="glass p-8 rounded-2xl border-white/5 flex flex-col">
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">Free</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">$0</span>
                  <span className="text-gray-500">/mês</span>
                </div>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3 text-gray-300">
                  <CheckCircle2 className="text-emerald-500 w-5 h-5" /> Links Ilimitados
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <CheckCircle2 className="text-emerald-500 w-5 h-5" /> Monetização Padrão
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <CheckCircle2 className="text-emerald-500 w-5 h-5" /> Analytics Básico
                </li>
              </ul>
              <Link to="/register" className="w-full py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-all text-center font-medium">
                Começar Grátis
              </Link>
            </div>
            <div className="glass p-8 rounded-2xl border-emerald-500/50 bg-emerald-500/5 relative overflow-hidden flex flex-col">
              <div className="absolute top-4 right-4 bg-emerald-500 text-white text-[10px] uppercase font-bold px-2 py-1 rounded">Popular</div>
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">Pro</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">$19</span>
                  <span className="text-gray-500">/mês</span>
                </div>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3 text-gray-300">
                  <CheckCircle2 className="text-emerald-500 w-5 h-5" /> Tudo do Free
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <CheckCircle2 className="text-emerald-500 w-5 h-5" /> RPM 20% Maior
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <CheckCircle2 className="text-emerald-500 w-5 h-5" /> Suporte Prioritário
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <CheckCircle2 className="text-emerald-500 w-5 h-5" /> Sem Anúncios Invasivos
                </li>
              </ul>
              <Link to="/register" className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white transition-all text-center font-medium">
                Assinar Agora
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setAuth(data.user, data.token);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass p-8 rounded-2xl w-full max-w-md border-white/10"
      >
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center mx-auto mb-4">
            <LinkIcon className="text-white w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold">Bem-vindo de volta</h1>
          <p className="text-gray-400 text-sm">Entre na sua conta para gerenciar seus links</p>
        </div>

        {error && <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded-lg text-sm mb-6">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors"
              placeholder="seu@email.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Senha</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors"
              placeholder="••••••••"
              required
            />
          </div>
          <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg font-semibold transition-all">
            Entrar
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-6">
          Não tem uma conta? <Link to="/register" className="text-emerald-500 hover:underline">Registre-se</Link>
        </p>
      </motion.div>
    </div>
  );
};

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setAuth(data.user, data.token);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass p-8 rounded-2xl w-full max-w-md border-white/10"
      >
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center mx-auto mb-4">
            <LinkIcon className="text-white w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold">Criar nova conta</h1>
          <p className="text-gray-400 text-sm">Comece a monetizar seus links hoje</p>
        </div>

        {error && <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded-lg text-sm mb-6">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Nome Completo</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors"
              placeholder="João Silva"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors"
              placeholder="seu@email.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Senha</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors"
              placeholder="••••••••"
              required
            />
          </div>
          <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg font-semibold transition-all">
            Registrar
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-6">
          Já tem uma conta? <Link to="/login" className="text-emerald-500 hover:underline">Entre aqui</Link>
        </p>
      </motion.div>
    </div>
  );
};

const DashboardHome = () => {
  const { user, token } = useAuthStore();
  const [links, setLinks] = useState<LinkType[]>([]);
  const [newUrl, setNewUrl] = useState('');
  const [createdHash, setCreatedHash] = useState('');
  const [chartData, setChartData] = useState<any[]>([]);
  const [recentClicks, setRecentClicks] = useState<any[]>([]);

  const fetchDashboardData = async () => {
    try {
      const [linksRes, chartRes, recentRes] = await Promise.all([
        fetch('/api/links', { headers: { 'Authorization': `Bearer ${token}` } }),
        fetch('/api/stats/clicks', { headers: { 'Authorization': `Bearer ${token}` } }),
        fetch('/api/stats/recent-clicks', { headers: { 'Authorization': `Bearer ${token}` } })
      ]);

      if (linksRes.ok) setLinks(await linksRes.json());
      if (chartRes.ok) setChartData(await chartRes.json());
      if (recentRes.ok) setRecentClicks(await recentRes.json());
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/links', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ original_url: newUrl }),
    });
    const data = await res.json();
    if (data.hash) {
      setCreatedHash(data.hash);
      setNewUrl('');
      fetchDashboardData();
    }
  };

  const handleArchive = async (id: number) => {
    try {
      const res = await fetch(`/api/links/${id}/archive`, {
        method: 'PATCH',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Falha ao arquivar link');
      }
      fetchDashboardData();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Tem certeza que deseja excluir este link?')) return;
    try {
      const res = await fetch(`/api/links/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Falha ao excluir link');
      }
      fetchDashboardData();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleEdit = async (id: number, currentUrl: string) => {
    const newUrl = prompt('Editar URL Original:', currentUrl);
    if (newUrl && newUrl !== currentUrl) {
      try {
        const res = await fetch(`/api/links/${id}`, {
          method: 'PUT',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ original_url: newUrl }),
        });
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || 'Falha ao editar link');
        }
        fetchDashboardData();
      } catch (err: any) {
        alert(err.message);
      }
    }
  };

  const stats = [
    { label: 'Receita Total', value: `$${user?.balance.toFixed(4)}`, icon: Wallet, color: 'text-emerald-500' },
    { label: 'Cliques Totais', value: links.reduce((acc, l) => acc + l.cliques, 0), icon: BarChart3, color: 'text-blue-500' },
    { label: 'RPM Médio', value: '$1.50', icon: TrendingUp, color: 'text-purple-500' },
    { label: 'Links Ativos', value: links.filter(l => l.status === 'active').length, icon: LinkIcon, color: 'text-orange-500' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-2">Olá, {user?.name} 👋</h1>
        <p className="text-gray-400">Aqui está o resumo da sua conta hoje.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="glass p-6 rounded-2xl border-white/5">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 rounded-lg bg-white/5 ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            <div className="text-2xl font-bold mb-1">{stat.value}</div>
            <div className="text-gray-500 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="glass p-6 rounded-2xl border-white/5">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-bold">Desempenho de Cliques</h2>
              <div className="text-xs text-gray-500">Últimos 7 dias</div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                  <XAxis dataKey="name" stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#141414', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    itemStyle={{ color: '#10b981' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#10b981" fillOpacity={1} fill="url(#colorValue)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass p-6 rounded-2xl border-white/5">
            <h2 className="font-bold mb-6">Cliques Recentes</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-xs text-gray-500 uppercase tracking-wider border-b border-white/5">
                    <th className="px-4 py-3 font-medium">Link</th>
                    <th className="px-4 py-3 font-medium">IP</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 font-medium">Data</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {recentClicks.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-gray-500 text-sm">
                        Nenhum clique registrado ainda.
                      </td>
                    </tr>
                  ) : (
                    recentClicks.map((click) => (
                      <tr key={click.id} className="text-sm">
                        <td className="px-4 py-4 font-mono text-emerald-500">{click.hash}</td>
                        <td className="px-4 py-4 text-gray-400">{click.ip}</td>
                        <td className="px-4 py-4">
                          <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                            click.is_valid ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'
                          }`}>
                            {click.is_valid ? 'Válido' : 'Inválido'}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-gray-500">
                          {new Date(click.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="glass p-6 rounded-2xl border-white/5 flex flex-col">
          <h2 className="font-bold mb-6">Encurtar Novo Link</h2>
          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">URL Original</label>
              <input 
                type="url" 
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors"
                placeholder="https://exemplo.com/pagina-longa"
                required
              />
            </div>
            <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-2.5 rounded-lg font-semibold transition-all flex items-center justify-center gap-2">
              <Plus className="w-5 h-5" /> Encurtar
            </button>
          </form>

          {createdHash && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl"
            >
              <div className="text-xs text-emerald-500 font-bold uppercase mb-2">Link Gerado!</div>
              <div className="flex items-center justify-between bg-black/20 p-2 rounded-lg">
                <code className="text-sm truncate mr-2">{window.location.origin}/l/{createdHash}</code>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(`${window.location.origin}/l/${createdHash}`);
                  }}
                  className="p-1.5 hover:bg-white/10 rounded-md transition-colors"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <div className="glass rounded-2xl border-white/5 overflow-hidden">
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <h2 className="font-bold">Links Recentes</h2>
          <Link to="/dashboard/links" className="text-emerald-500 text-sm hover:underline">Ver todos</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-500 text-sm border-b border-white/5">
                <th className="px-6 py-4 font-medium">Hash</th>
                <th className="px-6 py-4 font-medium">URL Original</th>
                <th className="px-6 py-4 font-medium">Cliques</th>
                <th className="px-6 py-4 font-medium">Receita</th>
                <th className="px-6 py-4 font-medium">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {links.slice(0, 5).map((link) => (
                <tr key={link.id} className={`hover:bg-white/[0.02] transition-colors ${link.status === 'archived' ? 'opacity-50' : ''}`}>
                  <td className="px-6 py-4 font-mono text-emerald-500 text-sm">
                    {link.hash}
                    {link.status === 'archived' && <span className="ml-2 text-[10px] bg-white/10 px-1 rounded">ARQUIVADO</span>}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400 truncate max-w-[200px]">{link.original_url}</td>
                  <td className="px-6 py-4 text-sm">{link.cliques}</td>
                  <td className="px-6 py-4 text-sm font-medium text-emerald-500">${link.receita_total.toFixed(4)}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => handleEdit(link.id, link.original_url)}
                        className="p-1.5 hover:bg-white/5 rounded-lg transition-colors text-gray-400 hover:text-white"
                        title="Editar"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => handleArchive(link.id)}
                        className={`p-1.5 hover:bg-white/5 rounded-lg transition-colors ${link.status === 'archived' ? 'text-emerald-500' : 'text-gray-400 hover:text-white'}`}
                        title={link.status === 'archived' ? 'Desarquivar' : 'Arquivar'}
                      >
                        <Archive className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => handleDelete(link.id)}
                        className="p-1.5 hover:bg-white/5 rounded-lg transition-colors text-gray-400 hover:text-red-500"
                        title="Excluir"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <a 
                        href={`${window.location.origin}/l/${link.hash}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-1.5 hover:bg-white/5 rounded-lg transition-colors text-gray-400 hover:text-white"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
              {links.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-gray-500">Nenhum link criado ainda.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const LinksPage = () => {
  const { user, token } = useAuthStore();
  const [links, setLinks] = useState<LinkType[]>([]);
  const [newUrl, setNewUrl] = useState('');
  const [createdHash, setCreatedHash] = useState('');

  const fetchLinks = () => {
    fetch('/api/links', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(data => setLinks(data));
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/links', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ original_url: newUrl }),
    });
    const data = await res.json();
    if (data.hash) {
      setCreatedHash(data.hash);
      setNewUrl('');
      fetchLinks();
    }
  };

  const handleArchive = async (id: number) => {
    try {
      const res = await fetch(`/api/links/${id}/archive`, {
        method: 'PATCH',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Falha ao arquivar link');
      }
      fetchLinks();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Tem certeza que deseja excluir este link?')) return;
    try {
      const res = await fetch(`/api/links/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Falha ao excluir link');
      }
      fetchLinks();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleEdit = async (id: number, currentUrl: string) => {
    const newUrl = prompt('Editar URL Original:', currentUrl);
    if (newUrl && newUrl !== currentUrl) {
      try {
        const res = await fetch(`/api/links/${id}`, {
          method: 'PUT',
          headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ original_url: newUrl }),
        });
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || 'Falha ao editar link');
        }
        fetchLinks();
      } catch (err: any) {
        alert(err.message);
      }
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold mb-2">Meus Links</h1>
          <p className="text-gray-400">Gerencie todos os seus links encurtados aqui.</p>
        </div>
        <button 
          onClick={() => document.getElementById('new-link-input')?.focus()}
          className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2"
        >
          <Plus className="w-5 h-5" /> Novo Link
        </button>
      </div>

      <div className="glass p-6 rounded-2xl border-white/5">
        <h2 className="font-bold mb-4">Encurtar Novo Link</h2>
        <form onSubmit={handleCreate} className="flex gap-4">
          <input 
            id="new-link-input"
            type="url" 
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
            className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors"
            placeholder="https://exemplo.com/pagina-longa"
            required
          />
          <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2.5 rounded-lg font-semibold transition-all">
            Encurtar
          </button>
        </form>
        {createdHash && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-500/20 rounded-lg">
                <Check className="text-emerald-500 w-4 h-4" />
              </div>
              <div>
                <div className="text-xs text-emerald-500 font-bold uppercase">Link Pronto!</div>
                <code className="text-sm">{window.location.origin}/l/{createdHash}</code>
              </div>
            </div>
            <button 
              onClick={() => navigator.clipboard.writeText(`${window.location.origin}/l/${createdHash}`)}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <Copy className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </div>

      <div className="glass rounded-2xl border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-500 text-sm border-b border-white/5">
                <th className="px-6 py-4 font-medium">Hash</th>
                <th className="px-6 py-4 font-medium">URL Original</th>
                <th className="px-6 py-4 font-medium">Cliques</th>
                <th className="px-6 py-4 font-medium">Receita</th>
                <th className="px-6 py-4 font-medium">Data</th>
                <th className="px-6 py-4 font-medium">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {links.map((link) => (
                <tr key={link.id} className={`hover:bg-white/[0.02] transition-colors ${link.status === 'archived' ? 'opacity-50' : ''}`}>
                  <td className="px-6 py-4 font-mono text-emerald-500 text-sm">
                    {link.hash}
                    {link.status === 'archived' && <span className="ml-2 text-[10px] bg-white/10 px-1 rounded">ARQUIVADO</span>}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400 truncate max-w-[300px]">{link.original_url}</td>
                  <td className="px-6 py-4 text-sm">{link.cliques}</td>
                  <td className="px-6 py-4 text-sm font-medium text-emerald-500">${link.receita_total.toFixed(4)}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{new Date(link.created_at).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => navigator.clipboard.writeText(`${window.location.origin}/l/${link.hash}`)}
                        className="p-2 hover:bg-white/5 rounded-lg transition-colors text-gray-400 hover:text-white"
                        title="Copiar Link"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleEdit(link.id, link.original_url)}
                        className="p-2 hover:bg-white/5 rounded-lg transition-colors text-gray-400 hover:text-white"
                        title="Editar"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleArchive(link.id)}
                        className={`p-2 hover:bg-white/5 rounded-lg transition-colors ${link.status === 'archived' ? 'text-emerald-500' : 'text-gray-400 hover:text-white'}`}
                        title={link.status === 'archived' ? 'Desarquivar' : 'Arquivar'}
                      >
                        <Archive className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(link.id)}
                        className="p-2 hover:bg-white/5 rounded-lg transition-colors text-gray-400 hover:text-red-500"
                        title="Excluir"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <a 
                        href={`${window.location.origin}/l/${link.hash}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-2 hover:bg-white/5 rounded-lg transition-colors text-gray-400 hover:text-white"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
              {links.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-20 text-center text-gray-500">
                    Você ainda não encurtou nenhum link.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const FinancePage = () => {
  const { user, token, setAuth } = useAuthStore();
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([]);
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const fetchData = async () => {
    // Refresh user data for balance
    const userRes = await fetch('/api/auth/me', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const userData = await userRes.json();
    if (userData.id) {
      // Update local store with fresh balance
      // Note: setAuth expects (user, token)
      setAuth(userData, token!);
    }

    // Fetch withdrawals
    const withdrawalsRes = await fetch('/api/withdrawals', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const withdrawalsData = await withdrawalsRes.json();
    setWithdrawals(withdrawalsData);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleWithdraw = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const res = await fetch('/api/withdrawals', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ amount: parseFloat(amount) }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      
      setMessage({ type: 'success', text: 'Solicitação de saque enviada com sucesso!' });
      setAmount('');
      fetchData();
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-2">Financeiro</h1>
        <p className="text-gray-400">Gerencie seu saldo e solicitações de saque.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-6">
          <div className="glass p-8 rounded-2xl border-emerald-500/20 bg-emerald-500/5">
            <div className="text-gray-400 text-sm mb-2">Saldo Disponível</div>
            <div className="text-4xl font-bold text-emerald-500 mb-6">${user?.balance.toFixed(4)}</div>
            <div className="text-xs text-gray-500">Mínimo para saque: $5.00</div>
          </div>

          <div className="glass p-6 rounded-2xl border-white/5">
            <h2 className="font-bold mb-4">Solicitar Saque</h2>
            {message.text && (
              <div className={`p-3 rounded-lg text-sm mb-4 ${
                message.type === 'success' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'
              }`}>
                {message.text}
              </div>
            )}
            <form onSubmit={handleWithdraw} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Valor (USD)</label>
                <input 
                  type="number" 
                  step="0.01"
                  min="5"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors"
                  placeholder="0.00"
                  required
                />
              </div>
              <button 
                disabled={loading || !user || user.balance < 5}
                className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-white/5 disabled:text-gray-500 text-white py-3 rounded-lg font-semibold transition-all"
              >
                {loading ? 'Processando...' : 'Solicitar Saque'}
              </button>
            </form>
          </div>
        </div>

        <div className="md:col-span-2 glass rounded-2xl border-white/5 overflow-hidden">
          <div className="p-6 border-b border-white/5">
            <h2 className="font-bold">Histórico de Saques</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-500 text-sm border-b border-white/5">
                  <th className="px-6 py-4 font-medium">ID</th>
                  <th className="px-6 py-4 font-medium">Valor</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">Data</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {withdrawals.map((w) => (
                  <tr key={w.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-6 py-4 text-sm text-gray-500">#{w.id.toString().slice(-6)}</td>
                    <td className="px-6 py-4 text-sm font-medium text-emerald-500">${w.amount.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                        w.status === 'approved' ? 'bg-emerald-500/10 text-emerald-500' :
                        w.status === 'pending' ? 'bg-orange-500/10 text-orange-500' :
                        w.status === 'paid' ? 'bg-blue-500/10 text-blue-500' :
                        'bg-red-500/10 text-red-500'
                      }`}>
                        {w.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">{new Date(w.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
                {withdrawals.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-10 text-center text-gray-500">
                      Nenhuma solicitação de saque encontrada.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

const SettingsPage = () => {
  const { user, token, setAuth } = useAuthStore();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [paymentInfo, setPaymentInfo] = useState(user?.payment_info || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });
    try {
      const res = await fetch('/api/auth/profile', {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ name, email, payment_info: paymentInfo }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setAuth(data, token!);
      setMessage({ type: 'success', text: 'Perfil atualizado com sucesso!' });
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });
    try {
      const res = await fetch('/api/auth/password', {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setMessage({ type: 'success', text: 'Senha atualizada com sucesso!' });
      setCurrentPassword('');
      setNewPassword('');
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold mb-2">Configurações</h1>
        <p className="text-gray-400">Gerencie suas informações pessoais e de segurança.</p>
      </div>

      {message.text && (
        <div className={`p-4 rounded-xl text-sm ${
          message.type === 'success' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'
        }`}>
          {message.text}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass p-6 rounded-2xl border-white/5 space-y-6">
          <h2 className="font-bold flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-500" /> Perfil
          </h2>
          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Nome</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Informação de Pagamento (Chave PIX / PayPal)</label>
              <input 
                type="text" 
                value={paymentInfo}
                onChange={(e) => setPaymentInfo(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors"
                placeholder="Sua chave PIX ou email PayPal"
              />
            </div>
            <button 
              disabled={loading}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-2.5 rounded-lg font-semibold transition-all"
            >
              Salvar Alterações
            </button>
          </form>
        </div>

        <div className="glass p-6 rounded-2xl border-white/5 space-y-6">
          <h2 className="font-bold flex items-center gap-2">
            <Shield className="w-5 h-5 text-emerald-500" /> Segurança
          </h2>
          <form onSubmit={handleUpdatePassword} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Senha Atual</label>
              <input 
                type="password" 
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Nova Senha</label>
              <input 
                type="password" 
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors"
                required
              />
            </div>
            <button 
              disabled={loading}
              className="w-full bg-white/5 hover:bg-white/10 text-white py-2.5 rounded-lg font-semibold border border-white/10 transition-all"
            >
              Atualizar Senha
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

const ToolsPage = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-2">Ferramentas</h1>
        <p className="text-gray-400">Aumente seus ganhos com nossas ferramentas avançadas.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass p-6 rounded-2xl border-white/5">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <LinkIcon className="text-emerald-500 w-5 h-5" />
            Full Page Script
          </h2>
          <p className="text-gray-400 text-sm mb-6">
            Transforme todos os links do seu site em links monetizados automaticamente.
          </p>
          <div className="bg-black/20 p-4 rounded-xl mb-6">
            <code className="text-xs text-emerald-500 block break-all">
              {`<script type="text/javascript">
  var ad_url = '${window.location.origin}/l/';
  var ad_exclude_domains = ['google.com', 'facebook.com'];
</script>
<script src="${window.location.origin}/js/fullpage.js"></script>`}
            </code>
          </div>
          <button className="w-full bg-white/5 hover:bg-white/10 text-white py-2.5 rounded-lg font-semibold border border-white/10 transition-all flex items-center justify-center gap-2">
            <Copy className="w-4 h-4" /> Copiar Script
          </button>
        </div>

        <div className="glass p-6 rounded-2xl border-white/5">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Plus className="text-emerald-500 w-5 h-5" />
            Encurtador em Massa
          </h2>
          <p className="text-gray-400 text-sm mb-6">
            Encurte até 20 links de uma só vez. Um por linha.
          </p>
          <textarea 
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors h-32 mb-4"
            placeholder="https://exemplo1.com&#10;https://exemplo2.com"
          ></textarea>
          <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-2.5 rounded-lg font-semibold transition-all">
            Encurtar Todos
          </button>
        </div>
      </div>
    </div>
  );
};

const ReferralsPage = () => {
  const { user } = useAuthStore();
  const referralLink = `${window.location.origin}/register?ref=${user?.id}`;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-2">Programa de Indicações</h1>
        <p className="text-gray-400">Convide seus amigos e ganhe 10% dos lucros deles para sempre!</p>
      </div>

      <div className="glass p-8 rounded-2xl border-white/5 text-center max-w-2xl mx-auto">
        <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Users className="text-emerald-500 w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold mb-2">Seu Link de Indicação</h2>
        <p className="text-gray-400 text-sm mb-6">Compartilhe este link e comece a ganhar passivamente.</p>
        
        <div className="flex items-center gap-2 bg-black/20 p-3 rounded-xl mb-8">
          <code className="flex-1 text-sm truncate">{referralLink}</code>
          <button 
            onClick={() => navigator.clipboard.writeText(referralLink)}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors text-emerald-500"
          >
            <Copy className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-white/5 rounded-xl border border-white/5">
            <div className="text-gray-500 text-xs uppercase font-bold mb-1">Total Indicados</div>
            <div className="text-2xl font-bold">0</div>
          </div>
          <div className="p-4 bg-white/5 rounded-xl border border-white/5">
            <div className="text-gray-500 text-xs uppercase font-bold mb-1">Ganhos Totais</div>
            <div className="text-2xl font-bold text-emerald-500">$0.0000</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SupportPage = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-2">Suporte</h1>
        <p className="text-gray-400">Estamos aqui para ajudar você.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass p-6 rounded-2xl border-white/5 text-center">
          <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mx-auto mb-4">
            <ExternalLink className="text-emerald-500 w-6 h-6" />
          </div>
          <h3 className="font-bold mb-2">Telegram</h3>
          <p className="text-gray-400 text-sm mb-4">Entre no nosso canal oficial.</p>
          <a href="#" className="text-emerald-500 text-sm font-bold hover:underline">Abrir Telegram</a>
        </div>
        <div className="glass p-6 rounded-2xl border-white/5 text-center">
          <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="text-emerald-500 w-6 h-6" />
          </div>
          <h3 className="font-bold mb-2">WhatsApp</h3>
          <p className="text-gray-400 text-sm mb-4">Fale conosco diretamente.</p>
          <a href="#" className="text-emerald-500 text-sm font-bold hover:underline">Abrir WhatsApp</a>
        </div>
        <div className="glass p-6 rounded-2xl border-white/5 text-center">
          <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Settings className="text-emerald-500 w-6 h-6" />
          </div>
          <h3 className="font-bold mb-2">Email</h3>
          <p className="text-gray-400 text-sm mb-4">Envie um email para nós.</p>
          <a href="mailto:suporte@linkmonetize.com" className="text-emerald-500 text-sm font-bold hover:underline">Enviar Email</a>
        </div>
      </div>

      <div className="glass p-8 rounded-2xl border-white/5">
        <h2 className="text-xl font-bold mb-6">Enviar Ticket</h2>
        <form className="space-y-4 max-w-xl">
          <div>
            <label className="block text-sm text-gray-400 mb-2">Assunto</label>
            <input 
              type="text" 
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors"
              placeholder="Ex: Problema com saque"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Mensagem</label>
            <textarea 
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors h-32"
              placeholder="Descreva seu problema em detalhes..."
            ></textarea>
          </div>
          <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-2.5 rounded-lg font-semibold transition-all">
            Enviar Ticket
          </button>
        </form>
      </div>
    </div>
  );
};

const AdminPage = () => {
  const { token } = useAuthStore();
  const [settings, setSettings] = useState({ rpm_global: '1.50', monetization_enabled: '1' });
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetch('/api/admin/settings', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(data => setSettings(data));

    fetch('/api/admin/stats', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(data => setStats(data));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(settings),
      });
      if (!res.ok) throw new Error('Falha ao salvar configurações');
      setMessage({ type: 'success', text: 'Configurações globais atualizadas!' });
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold mb-2">Painel Administrativo</h1>
        <p className="text-gray-400">Visão geral e configurações globais da plataforma.</p>
      </div>

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass p-6 rounded-2xl border-white/5">
            <div className="text-gray-500 text-sm mb-1">Total de Links</div>
            <div className="text-2xl font-bold">{stats.total_links}</div>
          </div>
          <div className="glass p-6 rounded-2xl border-white/5">
            <div className="text-gray-500 text-sm mb-1">Total de Usuários</div>
            <div className="text-2xl font-bold">{stats.total_users}</div>
          </div>
          <div className="glass p-6 rounded-2xl border-white/5">
            <div className="text-gray-500 text-sm mb-1">Total de Cliques</div>
            <div className="text-2xl font-bold">{stats.total_clicks}</div>
          </div>
          <div className="glass p-6 rounded-2xl border-white/5">
            <div className="text-gray-500 text-sm mb-1">Saques Pendentes</div>
            <div className="text-2xl font-bold text-orange-500">{stats.pending_withdrawals}</div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass p-6 rounded-2xl border-white/5">
          <h2 className="font-bold mb-6">Configurações do Sistema</h2>
          {message.text && (
            <div className={`p-4 rounded-xl text-sm mb-6 ${
              message.type === 'success' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'
            }`}>
              {message.text}
            </div>
          )}
          <form onSubmit={handleSave} className="space-y-6">
            <div>
              <label className="block text-sm text-gray-400 mb-2">RPM Global ($ por 1000 cliques)</label>
              <input 
                type="number" 
                step="0.01"
                value={settings.rpm_global}
                onChange={(e) => setSettings({ ...settings, rpm_global: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Monetização Ativa</label>
              <select 
                value={settings.monetization_enabled}
                onChange={(e) => setSettings({ ...settings, monetization_enabled: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-emerald-500 transition-colors"
              >
                <option value="1">Sim</option>
                <option value="0">Não</option>
              </select>
            </div>
            <button 
              disabled={loading}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg font-semibold transition-all"
            >
              Salvar Configurações
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

const StaffPage = () => {
  const { token } = useAuthStore();
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetch('/api/admin/stats', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(data => setStats(data));
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-2">Painel da Equipe</h1>
        <p className="text-gray-400">Monitoramento em tempo real da plataforma.</p>
      </div>

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass p-6 rounded-2xl border-white/5">
            <div className="text-gray-500 text-sm mb-1">Cliques Hoje</div>
            <div className="text-2xl font-bold">{stats.total_clicks}</div>
          </div>
          <div className="glass p-6 rounded-2xl border-white/5">
            <div className="text-gray-500 text-sm mb-1">Novos Links</div>
            <div className="text-2xl font-bold">{stats.total_links}</div>
          </div>
          <div className="glass p-6 rounded-2xl border-white/5">
            <div className="text-gray-500 text-sm mb-1">Usuários Ativos</div>
            <div className="text-2xl font-bold">{stats.total_users}</div>
          </div>
        </div>
      )}
    </div>
  );
};

const IntermediatePage = () => {
  const { hash } = useParams();
  const [link, setLink] = useState<LinkType | null>(null);
  const [countdown, setCountdown] = useState(10);
  const [canRedirect, setCanRedirect] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/l/${hash}`)
      .then(res => res.json())
      .then(data => {
        setLink(data);
        setLoading(false);
      });
  }, [hash]);

  useEffect(() => {
    if (countdown > 0 && !loading) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (countdown === 0) {
      setCanRedirect(true);
    }
  }, [countdown, loading]);

  const handleRedirect = async () => {
    if (!canRedirect || !link) return;
    
    // Track click
    await fetch(`/api/l/${hash}/click`, { method: 'POST' });
    
    // Redirect
    window.location.href = link.original_url;
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Carregando...</div>;
  if (!link) return <div className="min-h-screen flex items-center justify-center">Link não encontrado.</div>;

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center px-4">
      <div className="glass p-8 rounded-3xl max-w-lg w-full text-center border-white/10">
        <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Clock className="text-emerald-500 w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Seu link está quase pronto!</h1>
        <p className="text-gray-400 mb-8">Aguarde alguns segundos para prosseguir para o destino.</p>
        
        {/* Placeholder for Ads */}
        <div className="bg-white/5 border border-dashed border-white/10 rounded-2xl h-48 flex items-center justify-center mb-8">
          <span className="text-gray-600 text-sm uppercase tracking-widest font-bold">Publicidade</span>
        </div>

        <button 
          onClick={handleRedirect}
          disabled={!canRedirect}
          className={`w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 ${
            canRedirect 
              ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/20' 
              : 'bg-white/5 text-gray-500 cursor-not-allowed'
          }`}
        >
          {canRedirect ? (
            <>Prosseguir para o Link <ArrowRight className="w-5 h-5" /></>
          ) : (
            <>Aguarde {countdown}s...</>
          )}
        </button>
      </div>
      
      <p className="mt-8 text-gray-600 text-sm">Protegido por LinkMonetize</p>
    </div>
  );
};

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
};

// --- MAIN APP ---

export default function App() {
  const { user } = useAuthStore();

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/l/:hash" element={<IntermediatePage />} />
      
      <Route path="/dashboard">
        <Route index element={user ? <DashboardLayout><DashboardHome /></DashboardLayout> : <LoginPage />} />
        <Route path="links" element={user ? <DashboardLayout><LinksPage /></DashboardLayout> : <LoginPage />} />
        <Route path="tools" element={user ? <DashboardLayout><ToolsPage /></DashboardLayout> : <LoginPage />} />
        <Route path="referrals" element={user ? <DashboardLayout><ReferralsPage /></DashboardLayout> : <LoginPage />} />
        <Route path="support" element={user ? <DashboardLayout><SupportPage /></DashboardLayout> : <LoginPage />} />
        <Route path="finance" element={user ? <DashboardLayout><FinancePage /></DashboardLayout> : <LoginPage />} />
        <Route path="settings" element={user ? <DashboardLayout><SettingsPage /></DashboardLayout> : <LoginPage />} />
      </Route>

      <Route path="/admin" element={user?.role === 'admin' ? <DashboardLayout><AdminPage /></DashboardLayout> : <LoginPage />} />
      <Route path="/staff" element={(user?.role === 'admin' || user?.role === 'staff') ? <DashboardLayout><StaffPage /></DashboardLayout> : <LoginPage />} />

      {/* Fallback */}
      <Route path="*" element={<LandingPage />} />
    </Routes>
  );
}
