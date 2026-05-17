import { useState, useContext, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { ShieldAlert, RefreshCw, ArrowRight } from 'lucide-react';
import Toast from '../components/Toast';

const VerifyOTP = () => {
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
    
    const inputRefs = useRef([]);
    const location = useLocation();
    const navigate = useNavigate();
    const { loginUser } = useContext(AuthContext);

    const email = location.state?.email;

    useEffect(() => {
        if (!email) {
            navigate('/login');
        }

        const timer = setInterval(() => {
            setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);

        return () => clearInterval(timer);
    }, [email, navigate]);

    const handleChange = (index, e) => {
        const value = e.target.value;
        if (isNaN(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value.substring(value.length - 1);
        setOtp(newOtp);

        // Move to next input if current is filled
        if (value && index < 5) {
            inputRefs.current[index + 1].focus();
        }
    };

    const handleKeyDown = (index, e) => {
        // Move to previous input on backspace
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1].focus();
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const otpString = otp.join('');
        if (otpString.length !== 6) {
            setError('Please enter a valid 6-digit OTP');
            return;
        }

        setError('');
        setIsLoading(true);

        try {
            const res = await axios.post('http://localhost:5000/api/auth/verify-otp', { email, otp: otpString });
            loginUser(
                { _id: res.data._id, name: res.data.name, email: res.data.email, role: res.data.role },
                res.data.token
            );
            navigate('/admin');
        } catch (err) {
            setError(err.response?.data?.message || 'Verification failed.');
            setOtp(['', '', '', '', '', '']);
            inputRefs.current[0].focus();
        } finally {
            setIsLoading(false);
        }
    };

    const handleResend = async () => {
        try {
            await axios.post('http://localhost:5000/api/auth/resend-otp', { email });
            setTimeLeft(300);
            setError('');
            alert('OTP has been resent to your email.');
        } catch (err) {
            setError('Failed to resend OTP.');
        }
    };

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-[#050508] relative">
            <Toast message={error} type="error" onClose={() => setError('')} />
            <div className="absolute top-[20%] left-[20%] w-[600px] h-[600px] bg-fintech-purple/10 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="w-full max-w-[480px] relative group my-8 z-10">
                {/* Glowing border effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-[#8b5cf6] via-[#3b82f6] to-[#10b981] rounded-[2.5rem] blur opacity-20 dark:opacity-40 transition duration-1000 group-hover:opacity-50"></div>
                
                <div className="relative bg-[#0a0a0f]/80 backdrop-blur-xl p-10 text-center rounded-[2.5rem] border border-white/10 shadow-2xl">
                    <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-[#8b5cf6]/30 shadow-[0_0_30px_rgba(139,92,246,0.2)]">
                        <ShieldAlert className="w-10 h-10 text-[#8b5cf6]" />
                    </div>
                    
                    <h2 className="text-2xl font-bold text-white mb-2">Two-Factor Authentication</h2>
                    <p className="text-gray-400 text-sm mb-8">
                        We've sent a secure verification code to <br/>
                        <span className="text-white font-medium">{email}</span>
                    </p>

                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="flex justify-center gap-2 sm:gap-3">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                ref={(el) => (inputRefs.current[index] = el)}
                                type="text"
                                maxLength={1}
                                value={digit}
                                onChange={(e) => handleChange(index, e)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                className="w-10 h-12 sm:w-12 sm:h-14 bg-white/5 border border-white/20 rounded-lg text-center text-xl text-white font-bold focus:outline-none focus:ring-2 focus:ring-fintech-purple focus:border-fintech-purple transition-all"
                            />
                        ))}
                    </div>

                    <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">Code expires in: <span className="text-fintech-purple font-medium">{formatTime(timeLeft)}</span></span>
                        <button 
                            type="button" 
                            onClick={handleResend}
                            disabled={timeLeft > 270} // disable if requested recently
                            className="text-fintech-blue hover:text-fintech-purple transition-colors flex items-center gap-1 disabled:opacity-50"
                        >
                            <RefreshCw className="w-3 h-3" /> Resend
                        </button>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading || otp.join('').length !== 6}
                        className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-fintech-purple to-fintech-blue hover:from-purple-500 hover:to-blue-500 text-white py-3.5 rounded-xl font-medium transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(139,92,246,0.3)]"
                    >
                        <span>{isLoading ? 'Verifying...' : 'Verify & Proceed'}</span>
                        {!isLoading && <ArrowRight className="w-5 h-5" />}
                    </button>
                </form>
                </div>
            </div>
        </div>
    );
};

export default VerifyOTP;
