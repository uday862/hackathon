import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Mail, Lock, EyeOff, Eye, ArrowRight, ArrowLeft, Sun, Moon, TrendingUp, BarChart3, BrainCircuit, ShieldCheck, KeyRound } from 'lucide-react';
import Toast from '../components/Toast';

const ForgotPassword = () => {
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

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

    const handleSendOTP = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setIsLoading(true);

        try {
            const res = await axios.post('http://localhost:5000/api/auth/forgot-password', { email });
            setSuccess(res.data.message);
            setStep(2);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to send OTP');
        } finally {
            setIsLoading(false);
        }
    };

    const handleResetPassword = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setIsLoading(true);

        try {
            const res = await axios.post('http://localhost:5000/api/auth/reset-password', { email, otp, newPassword });
            setSuccess(res.data.message);
            setTimeout(() => {
                navigate('/login');
            }, 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to reset password');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-gray-50 dark:bg-[#030308] text-gray-900 dark:text-white font-sans transition-colors duration-300">
            <Toast message={error || success} type={error ? "error" : "success"} onClose={() => { setError(''); setSuccess(''); }} />
            
            {/* Left Side - TradeX AI Branding (Hidden on mobile) */}
            <div className="hidden lg:flex lg:w-[55%] relative flex-col justify-between p-12 border-r border-gray-200 dark:border-white/5 overflow-hidden transition-colors duration-300">
                <div 
                    className="absolute inset-0 z-0 opacity-20 dark:opacity-40 mix-blend-multiply dark:mix-blend-screen bg-cover bg-center transition-opacity duration-300"
                    style={{ backgroundImage: `url('/trading_bg.png')` }}
                />
                <div className="absolute inset-0 z-0 bg-gradient-to-r from-gray-50 via-gray-50/90 dark:from-[#030308] dark:via-[#030308]/90 to-transparent transition-colors duration-300" />
                <div className="absolute inset-0 z-0 bg-gradient-to-t from-gray-50 via-transparent dark:from-[#030308] dark:via-transparent to-transparent transition-colors duration-300" />
                
                <div className="relative z-10 flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-gradient-to-br from-[#8b5cf6] to-[#3b82f6] flex items-center justify-center shadow-lg">
                        <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">TradeX <span className="text-[#8b5cf6]">AI</span></span>
                </div>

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

                    <div className="space-y-8">
                        <div className="flex gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-[#8b5cf6]/10 border border-[#8b5cf6]/20 flex items-center justify-center shrink-0">
                                <ShieldCheck className="w-6 h-6 text-[#8b5cf6]" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Secure Account Recovery</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Military-grade protection even when resetting credentials.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side - Forgot Password Form */}
            <div className="w-full lg:w-[45%] bg-white dark:bg-[#0a0a0f] relative flex flex-col items-center justify-center p-8 sm:p-12 transition-colors duration-300">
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
                        <Link to="/login" className="inline-flex items-center text-sm text-gray-500 hover:text-[#8b5cf6] transition-colors mb-8 group/link">
                            <ArrowLeft className="w-4 h-4 mr-2 group-hover/link:-translate-x-1 transition-transform" /> Back to Login
                        </Link>

                        <div className="mb-10">
                            <h2 className="text-3xl font-bold mb-3 text-gray-900 dark:text-white">Reset Password 🔒</h2>
                            <p className="text-gray-500 dark:text-gray-400 text-sm">
                                {step === 1 ? "Enter your email to receive a secure recovery code." : "Enter the OTP sent to your email and your new password."}
                            </p>
                        </div>

                    {step === 1 ? (
                        <form onSubmit={handleSendOTP} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wide">Registered Email</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-gray-400 dark:text-gray-500 group-focus-within:text-[#8b5cf6] transition-colors" />
                                    </div>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full pl-12 pr-4 py-3.5 bg-gray-50 dark:bg-[#14141a] border border-gray-200 dark:border-white/5 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#8b5cf6] focus:border-[#8b5cf6] transition-all text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600 shadow-inner"
                                        placeholder="Enter your account email"
                                        required
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full mt-4 flex items-center justify-center space-x-2 bg-gradient-to-r from-[#8b5cf6] to-[#3b82f6] hover:from-[#7c3aed] hover:to-[#2563eb] text-white py-3.5 rounded-xl font-semibold transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed shadow-md dark:shadow-[0_4px_20px_rgba(139,92,246,0.4)]"
                            >
                                <span>{isLoading ? 'Sending OTP...' : 'Send Recovery OTP'}</span>
                                {!isLoading && <ArrowRight className="w-5 h-5" />}
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={handleResetPassword} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wide">Security Code (OTP)</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <KeyRound className="h-5 w-5 text-gray-400 dark:text-gray-500 group-focus-within:text-[#8b5cf6] transition-colors" />
                                    </div>
                                    <input
                                        type="text"
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                        className="w-full pl-12 pr-4 py-3.5 bg-gray-50 dark:bg-[#14141a] border border-gray-200 dark:border-white/5 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#8b5cf6] focus:border-[#8b5cf6] transition-all text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600 shadow-inner tracking-widest"
                                        placeholder="Enter 6-digit code"
                                        maxLength="6"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wide">New Password</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-gray-400 dark:text-gray-500 group-focus-within:text-[#8b5cf6] transition-colors" />
                                    </div>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        className="w-full pl-12 pr-12 py-3.5 bg-gray-50 dark:bg-[#14141a] border border-gray-200 dark:border-white/5 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#8b5cf6] focus:border-[#8b5cf6] transition-all text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600 shadow-inner"
                                        placeholder="Create new password"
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

                            <button
                                type="submit"
                                disabled={isLoading || success.includes('successful')}
                                className="w-full mt-4 flex items-center justify-center space-x-2 bg-gradient-to-r from-[#10b981] to-[#059669] hover:from-[#059669] hover:to-[#047857] text-white py-3.5 rounded-xl font-semibold transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed shadow-md dark:shadow-[0_4px_20px_rgba(16,185,129,0.4)]"
                            >
                                <span>{isLoading ? 'Resetting...' : 'Confirm New Password'}</span>
                            </button>
                        </form>
                    )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
