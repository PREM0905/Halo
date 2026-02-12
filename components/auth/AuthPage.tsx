"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';

// A placeholder for the Google G logo SVG
const GoogleIcon = () => (
    <svg className="w-5 h-5" viewBox="0 0 48 48">
        <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path>
        <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path>
        <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path>
        <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C44.438,36.333,48,30.651,48,24C48,22.891,47.901,21.78,47.611,20.708C46.393,20.22,45.02,20,43.611,20.083z"></path>
    </svg>
);


export default function AuthPage() {
    const router = useRouter();
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [loading, setLoading] = useState<null | 'login' | 'google' | 'guest'>(null);
    const [error, setError] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading('login');
        setError('');
        try {
            // Mock API call
            await new Promise(resolve => setTimeout(resolve, 1500));
            console.log("Logging in with:", { email, password });
            // On success:
            // router.push('/dashboard');
        } catch (err: any) {
            setError(err.message || 'An unexpected error occurred.');
        } finally {
            setLoading(null);
        }
    };

    return (
        <div className="w-screen h-screen bg-gradient-to-br from-[#0a0e14] to-[#11151c] flex items-center justify-center p-8 font-sans">
            
            {/* Background Handprint Texture Placeholder */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -left-1/4 -top-1/4 w-1/2 h-3/4 bg-gradient-to-br from-white/5 via-white/0 to-white/0 rounded-full blur-3xl" />
                <div className="absolute -right-1/4 -bottom-1/4 w-1/2 h-3/4 bg-gradient-to-tl from-white/5 via-white/0 to-white/0 rounded-full blur-3xl" />
            </div>

            {/* Glassmorphism Card */}
            <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
                className="w-full max-w-md bg-black/20 backdrop-blur-[20px] border border-white/10 rounded-3xl shadow-2xl shadow-black/50"
            >
                <div className="p-10 sm:p-12 flex flex-col items-center text-center">
                    
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-5xl font-bold text-[#EFA896]">Halo</h1>
                        <p className="text-lg text-white/80 mt-2 tracking-wider">your personal space</p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleLogin} className="w-full space-y-5">
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full px-6 py-4 bg-gray-800/50 text-white placeholder-gray-400 rounded-full outline-none border border-transparent focus:border-[#EFA896]/50 focus:ring-2 focus:ring-[#EFA896]/30 transition-all duration-300"
                            />
                        </div>
                        <div className="relative">
                            <input
                                type={isPasswordVisible ? "text" : "password"}
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full px-6 py-4 bg-gray-800/50 text-white placeholder-gray-400 rounded-full outline-none border border-transparent focus:border-[#EFA896]/50 focus:ring-2 focus:ring-[#EFA896]/30 transition-all duration-300"
                            />
                            <button
                                type="button"
                                onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                            >
                                {isPasswordVisible ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>

                        {error && <p className="text-red-400 text-sm">{error}</p>}

                        <motion.button
                            type="submit"
                            disabled={!!loading}
                            whileHover={{ scale: loading ? 1 : 1.05 }}
                            whileTap={{ scale: loading ? 1 : 0.98 }}
                            className="w-full py-4 bg-[#EFA896] text-black font-bold rounded-full text-lg transition-colors duration-300 disabled:opacity-50"
                        >
                            {loading === 'login' ? 'Logging in...' : 'Login'}
                        </motion.button>
                    </form>

                    <div className="text-sm mt-4">
                        <a href="#" className="text-white/60 hover:text-white hover:underline transition-colors">
                            Forgot your password?
                        </a>
                    </div>

                    {/* Divider */}
                    <div className="flex items-center w-full my-6">
                        <div className="flex-grow h-px bg-white/10"></div>
                        <span className="mx-4 text-sm text-white/40">OR</span>
                        <div className="flex-grow h-px bg-white/10"></div>
                    </div>

                    {/* Social & Guest Logins */}
                    <div className="w-full space-y-4">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full flex items-center justify-center gap-3 py-3 border border-white/20 rounded-full bg-white/5 hover:bg-white/10 transition-colors duration-300"
                        >
                            <GoogleIcon />
                            <span className="font-medium text-white">Sign in with Google</span>
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full flex items-center justify-center gap-3 py-3 border border-[#EFA896]/50 rounded-full bg-transparent hover:bg-[#EFA896]/10 transition-colors duration-300"
                        >
                            <span className="font-medium text-[#EFA896]">Continue as guest</span>
                        </motion.button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
