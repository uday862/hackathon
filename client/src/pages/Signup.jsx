import { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { 
    Mail, Lock, User, EyeOff, Eye, ArrowRight, Sun, Moon, 
    BarChart3, BrainCircuit, ShieldCheck, TrendingUp, KeyRound
} from 'lucide-react';
import Toast from '../components/Toast';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [role, setRole] = useState('user');
    const [adminSecretCode, setAdminSecretCode] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const { loginUser } = useContext(AuthContext);

    // Theme state
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const res = await axios.post('http://localhost:5000/api/auth/signup', {
                name,
                email,
                password,
                role,
                adminSecretCode: role === 'admin' ? adminSecretCode : undefined
            });

            loginUser(
                { _id: res.data._id, name: res.data.name, email: res.data.email, role: res.data.role },
                res.data.token
            );
            
            navigate(res.data.role === 'admin' ? '/admin' : '/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleAuth = async () => {
        setIsLoading(true);
        setError('');
        try {
            const res = await axios.post('http://localhost:5000/api/auth/google-mock');
            loginUser(
                { _id: res.data._id, name: res.data.name, email: res.data.email, role: res.data.role },
                res.data.token
            );
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Google Login failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-gray-50 dark:bg-[#030308] text-gray-900 dark:text-white font-sans transition-colors duration-300">
            <Toast message={error} type="error" onClose={() => setError('')} />
            {/* Left Side - TradeX AI Branding (Hidden on mobile) */}
            <div className="hidden lg:flex lg:w-[55%] relative flex-col justify-between p-12 border-r border-gray-200 dark:border-white/5 overflow-hidden transition-colors duration-300">
                {/* Background Image & Gradient Overlays */}
                <div 
                    className="absolute inset-0 z-0 opacity-20 dark:opacity-40 mix-blend-multiply dark:mix-blend-screen bg-cover bg-center transition-opacity duration-300"
                    style={{ backgroundImage: `url('/trading_bg.png')` }}
                />
                <div className="absolute inset-0 z-0 bg-gradient-to-r from-gray-50 via-gray-50/90 dark:from-[#030308] dark:via-[#030308]/90 to-transparent transition-colors duration-300" />
                <div className="absolute inset-0 z-0 bg-gradient-to-t from-gray-50 via-transparent dark:from-[#030308] dark:via-transparent to-transparent transition-colors duration-300" />
                
                {/* Top Logo */}
                <div className="relative z-10 flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-gradient-to-br from-[#8b5cf6] to-[#3b82f6] flex items-center justify-center shadow-lg">
                        <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">TradeX <span className="text-[#8b5cf6]">AI</span></span>
                </div>

                {/* Main Copy */}
                <div className="relative z-10 max-w-lg mt-12">
                    <div className="flex items-center gap-3 mb-6 text-xs font-semibold tracking-wider text-[#3b82f6] uppercase">
                        <span>AI Powered</span>
                        <span className="w-1 h-1 rounded-full bg-[#3b82f6]" />
                        <span>Real-Time</span>
                        <span className="w-1 h-1 rounded-full bg-[#3b82f6]" />
                        <span>Secure</span>
                    </div>
                    <h1 className="text-5xl font-bold leading-tight mb-6 text-gray-900 dark:text-white">
                        Smart Trading.<br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8b5cf6] to-[#3b82f6]">Smarter Decisions.</span>
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 text-lg mb-12 leading-relaxed">
                        AI-driven analytics, real-time market data, and advanced tools to maximize your trading potential.
                    </p>

                    {/* Features */}
                    <div className="space-y-8">
                        <div className="flex gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-[#3b82f6]/10 border border-[#3b82f6]/20 flex items-center justify-center shrink-0">
                                <BarChart3 className="w-6 h-6 text-[#3b82f6]" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Real-Time Markets</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Live data, charts, and market insights in real time.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-[#10b981]/10 border border-[#10b981]/20 flex items-center justify-center shrink-0">
                                <BrainCircuit className="w-6 h-6 text-[#10b981]" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">AI Market Analysis</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">AI algorithms predict trends and opportunities.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-[#8b5cf6]/10 border border-[#8b5cf6]/20 flex items-center justify-center shrink-0">
                                <ShieldCheck className="w-6 h-6 text-[#8b5cf6]" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Secure & Private</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Bank-grade security to protect your funds and data.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Market Overview Widget */}
                <div className="relative z-10 mt-16 bg-white/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-xl dark:shadow-none transition-colors duration-300">
                    <div className="flex justify-between items-center mb-4">
                        <h4 className="font-semibold text-sm text-gray-900 dark:text-white">Market Overview</h4>
                        <button className="text-xs text-[#3b82f6] hover:text-[#8b5cf6] transition-colors">View All</button>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                        {/* BTC */}
                        <div className="bg-gray-50 dark:bg-[#030308]/50 p-4 rounded-xl border border-gray-100 dark:border-white/5 transition-colors duration-300">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-6 h-6 rounded-full bg-[#f7931a] flex items-center justify-center text-white text-xs font-bold">₿</div>
                                <span className="text-xs font-medium text-gray-500 dark:text-gray-300">BTC/USDT</span>
                            </div>
                            <div className="text-lg font-bold text-gray-900 dark:text-white">66,245.80</div>
                            <div className="text-xs text-[#10b981] mt-1">+ 2.35%</div>
                        </div>
                        {/* ETH */}
                        <div className="bg-gray-50 dark:bg-[#030308]/50 p-4 rounded-xl border border-gray-100 dark:border-white/5 transition-colors duration-300">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-6 h-6 rounded-full bg-[#627eea] flex items-center justify-center text-white text-xs font-bold">⧫</div>
                                <span className="text-xs font-medium text-gray-500 dark:text-gray-300">ETH/USDT</span>
                            </div>
                            <div className="text-lg font-bold text-gray-900 dark:text-white">3,142.25</div>
                            <div className="text-xs text-[#10b981] mt-1">+ 1.09%</div>
                        </div>
                        {/* NASDAQ */}
                        <div className="bg-gray-50 dark:bg-[#030308]/50 p-4 rounded-xl border border-gray-100 dark:border-white/5 transition-colors duration-300">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-6 h-6 rounded-full bg-[#0066cc] flex items-center justify-center text-white text-xs font-bold">N</div>
                                <span className="text-xs font-medium text-gray-500 dark:text-gray-300">NASDAQ</span>
                            </div>
                            <div className="text-lg font-bold text-gray-900 dark:text-white">18,632.76</div>
                            <div className="text-xs text-[#10b981] mt-1">+ 1.22%</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side - Signup Form */}
            <div className="w-full lg:w-[45%] bg-white dark:bg-[#0a0a0f] relative flex flex-col items-center justify-center p-8 sm:p-12 overflow-y-auto transition-colors duration-300">
                {/* Theme Toggle Top Right */}
                <div className="absolute top-8 right-8 flex items-center bg-gray-100 dark:bg-[#14141a] border border-gray-200 dark:border-white/5 rounded-full p-1 transition-colors duration-300 z-50">
                    <button 
                        onClick={() => setTheme('light')}
                        className={`p-2 rounded-full transition-colors ${theme === 'light' ? 'bg-[#8b5cf6] text-white shadow-md' : 'text-gray-400 hover:text-gray-700'}`}
                    >
                        <Sun className="w-4 h-4" />
                    </button>
                    <button 
                        onClick={() => setTheme('dark')}
                        className={`p-2 rounded-full transition-colors ${theme === 'dark' ? 'bg-[#8b5cf6] text-white shadow-[0_0_10px_rgba(139,92,246,0.3)]' : 'text-gray-400 hover:text-gray-300'}`}
                    >
                        <Moon className="w-4 h-4" />
                    </button>
                </div>

                <div className="w-full max-w-[480px] relative group my-8">
                    {/* Glowing animated border effect */}
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-[#8b5cf6] via-[#3b82f6] to-[#10b981] rounded-[2.5rem] blur opacity-20 dark:opacity-40 transition duration-1000 group-hover:opacity-50"></div>
                    
                    <div className="relative bg-white dark:bg-[#0a0a0f]/80 backdrop-blur-xl p-8 sm:p-12 rounded-[2.5rem] border border-gray-100 dark:border-white/10 shadow-2xl">
                        <div className="mb-10">
                            <h2 className="text-3xl font-bold mb-3 text-gray-900 dark:text-white">Create Account 🚀</h2>
                            <p className="text-gray-500 dark:text-gray-400 text-sm">Join the next generation of secure trading</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wide">Full Name</label>
                                <div className="relative group/input">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <User className="h-5 w-5 text-gray-400 dark:text-gray-500 group-focus-within/input:text-[#8b5cf6] transition-colors" />
                                    </div>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="w-full pl-12 pr-4 py-3.5 bg-gray-50 dark:bg-[#14141a] border border-gray-200 dark:border-white/5 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#8b5cf6] focus:border-[#8b5cf6] transition-all text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600 shadow-inner"
                                        placeholder="Enter your full name"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wide">Email Address</label>
                                <div className="relative group/input">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-gray-400 dark:text-gray-500 group-focus-within/input:text-[#8b5cf6] transition-colors" />
                                    </div>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full pl-12 pr-4 py-3.5 bg-gray-50 dark:bg-[#14141a] border border-gray-200 dark:border-white/5 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#8b5cf6] focus:border-[#8b5cf6] transition-all text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600 shadow-inner"
                                        placeholder="Enter your email"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wide">Password</label>
                                <div className="relative group/input">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-gray-400 dark:text-gray-500 group-focus-within/input:text-[#8b5cf6] transition-colors" />
                                    </div>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full pl-12 pr-12 py-3.5 bg-gray-50 dark:bg-[#14141a] border border-gray-200 dark:border-white/5 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#8b5cf6] focus:border-[#8b5cf6] transition-all text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600 shadow-inner"
                                        placeholder="Create a strong password"
                                        required
                                    />
                                    <button 
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-white transition-colors"
                                    >
                                        {showPassword ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-2 pt-2">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wide">Account Type</label>
                                <div className="grid grid-cols-2 gap-4">
                                    <button
                                        type="button"
                                        onClick={() => setRole('user')}
                                        className={`py-3 rounded-xl border text-sm font-medium transition-all ${
                                            role === 'user' 
                                            ? 'bg-[#3b82f6]/10 dark:bg-[#3b82f6]/20 border-[#3b82f6]/50 text-[#3b82f6]' 
                                            : 'bg-white dark:bg-[#14141a] border-gray-200 dark:border-white/5 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5'
                                        }`}
                                    >
                                        Standard Trader
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setRole('admin')}
                                        className={`py-3 rounded-xl border text-sm font-medium transition-all ${
                                            role === 'admin' 
                                            ? 'bg-[#8b5cf6]/10 dark:bg-[#8b5cf6]/20 border-[#8b5cf6]/50 text-[#8b5cf6]' 
                                            : 'bg-white dark:bg-[#14141a] border-gray-200 dark:border-white/5 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5'
                                        }`}
                                    >
                                        Administrator
                                    </button>
                                </div>
                            </div>

                            {/* Admin Secret Code Field */}
                            <div className={`transition-all duration-300 overflow-hidden ${role === 'admin' ? 'max-h-24 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                                <div className="space-y-2">
                                    <label className="text-xs font-semibold text-[#8b5cf6] uppercase tracking-wide flex items-center gap-1">
                                        <KeyRound className="w-3 h-3" /> System Access Code
                                    </label>
                                    <input
                                        type="password"
                                        value={adminSecretCode}
                                        onChange={(e) => setAdminSecretCode(e.target.value)}
                                        className="w-full px-4 py-3.5 bg-[#8b5cf6]/5 border border-[#8b5cf6]/30 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#8b5cf6] focus:border-[#8b5cf6] transition-all text-gray-900 dark:text-white placeholder:text-[#8b5cf6]/40"
                                        placeholder="Enter administrator code"
                                        required={role === 'admin'}
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full mt-8 flex items-center justify-center space-x-2 bg-gradient-to-r from-[#8b5cf6] to-[#3b82f6] hover:from-[#7c3aed] hover:to-[#2563eb] text-white py-3.5 rounded-xl font-semibold transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed shadow-md dark:shadow-[0_4px_20px_rgba(139,92,246,0.4)]"
                            >
                                <span>{isLoading ? 'Creating Account...' : 'Sign Up'}</span>
                                {!isLoading && <ArrowRight className="w-5 h-5" />}
                            </button>
                        </form>

                        <div className="mt-8 relative flex items-center justify-center">
                            <div className="absolute inset-x-0 h-px bg-gray-200 dark:bg-white/5"></div>
                            <span className="relative bg-white dark:bg-[#0a0a0f] px-4 text-xs text-gray-400 dark:text-gray-500 uppercase tracking-widest transition-colors duration-300">or sign up with</span>
                        </div>

                        <button 
                            onClick={handleGoogleAuth}
                            type="button"
                            className="mt-8 w-full flex items-center justify-center space-x-3 bg-gray-50 dark:bg-[#14141a] border border-gray-200 dark:border-white/5 hover:bg-gray-100 dark:hover:bg-white/5 text-gray-700 dark:text-white py-3.5 rounded-xl transition-all font-medium shadow-sm dark:shadow-none"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                            </svg>
                            <span>Sign up with Google</span>
                        </button>

                        <p className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
                            Already have an account?{' '}
                            <Link to="/login" className="text-[#8b5cf6] hover:text-[#7c3aed] dark:hover:text-white transition-colors font-medium">Log in</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
