// src/pages/Login.jsx
// Author: Aditya Gaikar | Project: NEXORA
import { useState } from 'react';
import { Lock, Mail, User, ArrowRight } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function Login() {
    const [isLogin, setIsLogin] = useState(true);
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();
    const { login, register } = useAuth();

    const onFieldChange = (event) => {
        const { name, value } = event.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const toggleMode = () => {
        setIsLogin((prev) => !prev);
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        try {
            if (isLogin) {
                await login({
                    email: form.email,
                    password: form.password,
                });
            } else {
                await register({
                    name: form.name,
                    email: form.email,
                    password: form.password,
                });
            }

            navigate('/catalog');
        } catch (err) {
            const message = err.message || 'Authentication failed. Please try again.';
            setError(message);
            toast.error(message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#f5f5f7] flex items-center justify-center p-6">
            <div className="w-full max-w-md">

                {/* Logo */}
                <div className="text-center mb-8">
                    <Link to="/" className="text-2xl font-black tracking-tighter text-gray-900 hover:text-blue-600 transition-colors">
                        NEXORA
                    </Link>
                    <p className="text-gray-500 text-sm mt-1">
                        {isLogin ? 'Sign in to your account' : 'Create a new account'}
                    </p>
                </div>

                <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-sm">
                    <form onSubmit={handleSubmit} className="space-y-5">

                        {!isLogin && (
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 mb-2 tracking-wide">FULL NAME</label>
                                <div className="relative">
                                    <User className="absolute left-4 top-3.5 text-gray-400" size={16} />
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        placeholder="Aditya Gaikar"
                                        value={form.name}
                                        onChange={onFieldChange}
                                        className="w-full bg-[#f5f5f7] border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                                    />
                                </div>
                            </div>
                        )}

                        <div>
                            <label className="block text-xs font-semibold text-gray-500 mb-2 tracking-wide">EMAIL</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-3.5 text-gray-400" size={16} />
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    placeholder="hello@nexora.in"
                                    value={form.email}
                                    onChange={onFieldChange}
                                    className="w-full bg-[#f5f5f7] border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-500 mb-2 tracking-wide">PASSWORD</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-3.5 text-gray-400" size={16} />
                                <input
                                    type="password"
                                    name="password"
                                    required
                                    placeholder="••••••••"
                                    value={form.password}
                                    onChange={onFieldChange}
                                    className="w-full bg-[#f5f5f7] border border-gray-200 rounded-xl pl-10 pr-4 py-3 text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                                />
                            </div>

                        {error && (
                            <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                                {error}
                            </p>
                        )}
                        </div>

                        {isLogin && (
                            <div className="text-right">
                                <button type="button" className="text-xs text-blue-600 hover:underline">
                                    Forgot password?
                                </button>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`w-full font-semibold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 group shadow-lg ${isSubmitting
                                ? 'bg-blue-300 text-blue-100 cursor-wait shadow-blue-100'
                                : 'bg-[#0071e3] hover:bg-blue-700 text-white shadow-blue-200'
                            }`}
                        >
                            {isSubmitting ? 'Please wait...' : (isLogin ? 'Sign In' : 'Create Account')}
                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <div className="mt-6 text-center pt-5 border-t border-gray-100">
                        <button
                            onClick={toggleMode}
                            className="text-gray-500 text-sm hover:text-blue-600 transition-colors"
                        >
                            {isLogin
                                ? "Don't have an account? "
                                : 'Already have an account? '
                            }
                            <span className="font-semibold text-blue-600">
                                {isLogin ? 'Sign Up' : 'Sign In'}
                            </span>
                        </button>
                    </div>
                </div>

                <p className="text-center text-xs text-gray-400 mt-6">
                    By signing in, you agree to NEXORA's{' '}
                    <a href="#" className="text-blue-600 hover:underline">Terms</a> and{' '}
                    <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>.
                </p>
            </div>
        </div>
    );
}