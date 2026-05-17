import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { 
    LogOut, User as UserIcon, Mail, Shield, TrendingUp, 
    BarChart3, Clock, Wallet, Sun, Moon, LayoutDashboard,
    ArrowRightLeft, History, BrainCircuit
} from 'lucide-react';

const UserDashboard = () => {
    // FIX: Destructure the correct variables from AuthContext
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const [portfolioValue, setPortfolioValue] = useState(12450.75);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
    const [aiSignals, setAiSignals] = useState([
        { pair: 'BTC/USDT', type: 'BUY', confidence: 94, reason: 'Volume Surge Detected', time: 'Just now' },
        { pair: 'ETH/USDT', type: 'HOLD', confidence: 78, reason: 'Consolidating Pattern', time: '2m ago' },
        { pair: 'SOL/USDT', type: 'SELL', confidence: 88, reason: 'RSI Overbought', time: '5m ago' }
    ]);

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    useEffect(() => {
        // Randomly fluctuate portfolio value every 3 seconds
        const interval = setInterval(() => {
            const change = (Math.random() * 20 - 10); // Between -10 and +10
            setPortfolioValue(prev => prev + change);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen flex bg-gray-50 dark:bg-[#030308] text-gray-900 dark:text-white font-sans transition-colors duration-300">
            {/* Sidebar */}
            <aside className="w-64 fixed inset-y-0 left-0 bg-white dark:bg-[#0a0a0f] border-r border-gray-200 dark:border-white/5 flex flex-col transition-colors duration-300 z-50 hidden md:flex">
                <div className="p-6 flex items-center gap-3 border-b border-gray-200 dark:border-white/5">
                    <div className="w-8 h-8 rounded bg-gradient-to-br from-[#8b5cf6] to-[#3b82f6] flex items-center justify-center shadow-lg shrink-0">
                        <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xl font-bold tracking-tight">TradeX <span className="text-[#8b5cf6]">AI</span></span>
                </div>

                <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
                    <Link to="/dashboard" className="flex items-center gap-3 px-4 py-3 bg-[#8b5cf6]/10 text-[#8b5cf6] rounded-xl font-medium transition-colors border border-[#8b5cf6]/20">
                        <LayoutDashboard className="w-5 h-5" />
                        Overview
                    </Link>
                    <Link to="#" className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-100 dark:hover:bg-white/5 rounded-xl font-medium transition-colors">
                        <Wallet className="w-5 h-5" />
                        Portfolio
                    </Link>
                    <Link to="#" className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-100 dark:hover:bg-white/5 rounded-xl font-medium transition-colors">
                        <ArrowRightLeft className="w-5 h-5" />
                        Trade
                    </Link>
                    <Link to="#" className="flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-100 dark:hover:bg-white/5 rounded-xl font-medium transition-colors">
                        <History className="w-5 h-5" />
                        History
                    </Link>
                </div>

                <div className="p-4 border-t border-gray-200 dark:border-white/5">
                    <button onClick={handleLogout} className="flex items-center gap-3 w-full px-4 py-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl font-medium transition-colors">
                        <LogOut className="w-5 h-5" />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
                {/* Topbar */}
                <header className="h-16 sticky top-0 z-40 bg-white/80 dark:bg-[#0a0a0f]/80 backdrop-blur-md border-b border-gray-200 dark:border-white/5 px-4 sm:px-8 flex items-center justify-between transition-colors duration-300">
                    <h1 className="text-xl font-bold hidden sm:block">Trader Dashboard</h1>
                    
                    {/* Mobile Branding */}
                    <div className="flex sm:hidden items-center gap-2">
                        <div className="w-6 h-6 rounded bg-gradient-to-br from-[#8b5cf6] to-[#3b82f6] flex items-center justify-center">
                            <TrendingUp className="w-3 h-3 text-white" />
                        </div>
                        <span className="font-bold">TradeX</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center bg-gray-100 dark:bg-[#14141a] border border-gray-200 dark:border-white/5 rounded-full p-1 transition-colors duration-300">
                            <button onClick={() => setTheme('light')} className={`p-1.5 rounded-full transition-colors ${theme === 'light' ? 'bg-[#8b5cf6] text-white shadow-md' : 'text-gray-400 hover:text-gray-700'}`}>
                                <Sun className="w-4 h-4" />
                            </button>
                            <button onClick={() => setTheme('dark')} className={`p-1.5 rounded-full transition-colors ${theme === 'dark' ? 'bg-[#8b5cf6] text-white shadow-[0_0_10px_rgba(139,92,246,0.3)]' : 'text-gray-400 hover:text-gray-300'}`}>
                                <Moon className="w-4 h-4" />
                            </button>
                        </div>
                        <button onClick={handleLogout} className="sm:hidden p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg">
                            <LogOut className="w-5 h-5" />
                        </button>
                    </div>
                </header>

                {/* Dashboard Content */}
                <main className="p-4 sm:p-8 space-y-8 flex-1">
                    {/* Profile Card */}
                    <section className="bg-white dark:bg-[#0a0a0f] rounded-2xl p-6 sm:p-8 border border-gray-200 dark:border-white/5 shadow-sm dark:shadow-none transition-colors duration-300 flex flex-col sm:flex-row items-center sm:items-start gap-6 relative overflow-hidden text-center sm:text-left">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#8b5cf6]/20 to-[#3b82f6]/20 blur-3xl rounded-full -mr-20 -mt-20"></div>
                        
                        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#3b82f6] flex items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.3)] shrink-0 z-10 border-4 border-white dark:border-[#030308]">
                            <span className="text-2xl sm:text-3xl font-bold text-white tracking-widest">{(user?.name?.substring(0, 2) || 'US').toUpperCase()}</span>
                        </div>

                        <div className="z-10 flex-1">
                            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 mb-2 sm:mb-4">
                                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">{user?.name || 'Guest User'}</h2>
                                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#3b82f6]/10 text-[#3b82f6] border border-[#3b82f6]/20 flex items-center gap-1">
                                    <Shield className="w-3 h-3" /> Standard Trader
                                </span>
                            </div>
                            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 text-gray-500 dark:text-gray-400 text-sm">
                                <div className="flex items-center gap-2">
                                    <Mail className="w-4 h-4" />
                                    {user?.email || 'user@tradex.ai'}
                                </div>
                                <div className="flex items-center gap-2">
                                    <UserIcon className="w-4 h-4" />
                                    User ID: {user?._id?.substring(0, 8) || 'TRX-1029'}...
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Dashboard Widgets */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white dark:bg-[#0a0a0f] p-6 rounded-2xl border border-gray-200 dark:border-white/5 flex flex-col gap-4 shadow-sm dark:shadow-none transition-colors">
                            <div className="w-12 h-12 rounded-xl bg-[#10b981]/10 flex items-center justify-center">
                                <Wallet className="w-6 h-6 text-[#10b981]" />
                            </div>
                            <div>
                                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Portfolio Value</p>
                                <h3 className="text-3xl font-bold mt-1 text-gray-900 dark:text-white transition-all duration-300">
                                    ${portfolioValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </h3>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-[#0a0a0f] p-6 rounded-2xl border border-gray-200 dark:border-white/5 flex flex-col gap-4 shadow-sm dark:shadow-none transition-colors">
                            <div className="w-12 h-12 rounded-xl bg-[#8b5cf6]/10 flex items-center justify-center">
                                <BarChart3 className="w-6 h-6 text-[#8b5cf6]" />
                            </div>
                            <div>
                                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Active AI Bots</p>
                                <h3 className="text-3xl font-bold mt-1 text-gray-900 dark:text-white">3</h3>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-[#0a0a0f] p-6 rounded-2xl border border-gray-200 dark:border-white/5 flex flex-col gap-4 shadow-sm dark:shadow-none transition-colors">
                            <div className="w-12 h-12 rounded-xl bg-[#3b82f6]/10 flex items-center justify-center">
                                <Clock className="w-6 h-6 text-[#3b82f6]" />
                            </div>
                            <div>
                                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Account Status</p>
                                <h3 className="text-3xl font-bold mt-1 text-[#3b82f6]">Verified</h3>
                            </div>
                        </div>
                    </div>

                    {/* Live AI Market Feed & Chart */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <section className="lg:col-span-2 bg-white dark:bg-[#0a0a0f] rounded-2xl p-6 sm:p-8 border border-gray-200 dark:border-white/5 shadow-sm dark:shadow-none transition-colors relative overflow-hidden">
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                        <TrendingUp className="w-5 h-5 text-[#8b5cf6]" /> AI Performance Analysis
                                    </h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Real-time market volatility tracking</p>
                                </div>
                                <div className="flex gap-2">
                                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/20 flex items-center gap-1">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse"></div> Live
                                    </span>
                                </div>
                            </div>
                            
                            {/* Mock SVG Chart */}
                            <div className="h-64 w-full relative">
                                <div className="absolute inset-0 bg-gradient-to-t from-[#8b5cf6]/5 to-transparent dark:from-[#8b5cf6]/10 rounded-b-xl"></div>
                                <svg className="w-full h-full" viewBox="0 0 1000 300" preserveAspectRatio="none">
                                    <defs>
                                        <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                                            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.5" />
                                            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.0" />
                                        </linearGradient>
                                    </defs>
                                    <path 
                                        d="M0,300 L0,150 Q50,100 100,160 T200,120 T300,180 T400,90 T500,150 T600,80 T700,190 T800,110 T900,150 L1000,70 L1000,300 Z" 
                                        fill="url(#chartGradient)" 
                                        className="transition-all duration-1000"
                                    />
                                    <path 
                                        d="M0,150 Q50,100 100,160 T200,120 T300,180 T400,90 T500,150 T600,80 T700,190 T800,110 T900,150 L1000,70" 
                                        fill="none" 
                                        stroke="#8b5cf6" 
                                        strokeWidth="3" 
                                    />
                                    {/* Mock points */}
                                    <circle cx="200" cy="120" r="4" fill="#fff" stroke="#8b5cf6" strokeWidth="2" className="animate-pulse" />
                                    <circle cx="400" cy="90" r="4" fill="#fff" stroke="#8b5cf6" strokeWidth="2" className="animate-pulse" />
                                    <circle cx="600" cy="80" r="4" fill="#fff" stroke="#8b5cf6" strokeWidth="2" className="animate-pulse" />
                                    <circle cx="800" cy="110" r="4" fill="#fff" stroke="#8b5cf6" strokeWidth="2" className="animate-pulse" />
                                    <circle cx="1000" cy="70" r="6" fill="#10b981" stroke="#fff" strokeWidth="2" className="animate-ping" />
                                </svg>
                                
                                {/* Grid lines */}
                                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20 dark:opacity-10 py-4">
                                    <div className="w-full h-px bg-gray-500"></div>
                                    <div className="w-full h-px bg-gray-500"></div>
                                    <div className="w-full h-px bg-gray-500"></div>
                                    <div className="w-full h-px bg-gray-500"></div>
                                </div>
                            </div>
                        </section>

                        <section className="bg-white dark:bg-[#0a0a0f] rounded-2xl p-6 sm:p-8 border border-gray-200 dark:border-white/5 shadow-sm dark:shadow-none transition-colors flex flex-col">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-6">
                                <BrainCircuit className="w-5 h-5 text-[#3b82f6]" /> Live AI Signals
                            </h3>
                            <div className="space-y-4 flex-1">
                                {aiSignals.map((signal, idx) => (
                                    <div key={idx} className="p-4 rounded-xl border border-gray-100 dark:border-white/5 bg-gray-50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="font-bold text-sm text-gray-900 dark:text-white">{signal.pair}</span>
                                            <span className="text-xs text-gray-500">{signal.time}</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <div className="flex items-center gap-2">
                                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                                                    signal.type === 'BUY' ? 'bg-[#10b981]/10 text-[#10b981]' : 
                                                    signal.type === 'SELL' ? 'bg-red-500/10 text-red-500' : 
                                                    'bg-yellow-500/10 text-yellow-500'
                                                }`}>
                                                    {signal.type}
                                                </span>
                                                <span className="text-xs text-gray-600 dark:text-gray-400">{signal.reason}</span>
                                            </div>
                                            <span className="text-xs font-semibold text-[#8b5cf6]">{signal.confidence}%</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button className="mt-4 w-full py-3 border border-gray-200 dark:border-white/10 rounded-xl text-sm font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                                View Full Analysis
                            </button>
                        </section>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default UserDashboard;
