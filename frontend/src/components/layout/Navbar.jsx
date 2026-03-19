// src/components/layout/Navbar.jsx
// Author: Aditya Gaikar | Project: NEXORA
import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

const NAV_LINKS = [
    { label: 'Shop', to: '/catalog' },
    { label: 'Compare', to: '/compare' },
    { label: 'Our Story', to: '/brand-story' },
    { label: 'Environment', to: '/environment' },
    { label: 'Support', to: '/support' },
];

export default function Navbar() {
    const { itemCount, openCart } = useCart();
    const { user, isAuthenticated, logout } = useAuth();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        if (!menuOpen) {
            return undefined;
        }

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [menuOpen]);

    return (
        <>
            <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
                    ? 'glass-strong border-b border-gray-100/50 shadow-soft'
                    : 'glass border-b border-transparent'
                }`}>
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-4 flex justify-between items-center">

                    {/* Logo */}
                    <Link
                        to="/"
                        className="text-gray-900 text-xl font-black tracking-tighter hover:text-primary transition-colors duration-300"
                    >
                        NEXORA
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-8">
                        {NAV_LINKS.map(({ label, to }) => (
                            <NavLink
                                key={to}
                                to={to}
                                className={({ isActive }) =>
                                    `text-sm font-medium transition-all duration-300 relative py-2 ${isActive
                                        ? 'text-primary'
                                        : 'text-gray-600 hover:text-gray-900'
                                    }`
                                }
                            >
                                {label}
                                {({ isActive }) => isActive && (
                                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                                )}
                            </NavLink>
                        ))}
                    </div>

                    {/* Right Controls */}
                    <div className="flex items-center gap-3">
                        <button
                            onClick={openCart}
                            className="relative p-2 text-gray-700 hover:text-primary transition-all duration-300 hover:bg-gray-50 rounded-full group"
                            aria-label="Open cart"
                        >
                            <ShoppingBag size={20} className="group-hover:scale-110 transition-transform" />
                            {itemCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-scale-in">
                                    {itemCount}
                                </span>
                            )}
                        </button>

                        {!isAuthenticated && (
                            <Link
                                to="/login"
                                className="hidden md:inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-full transition-all duration-300 bg-primary text-white hover:bg-primary-hover hover:shadow-lg hover:-translate-y-0.5 active:scale-95"
                            >
                                Sign In
                            </Link>
                        )}

                        {isAuthenticated && (
                            <div className="hidden md:flex items-center gap-4">
                                <Link 
                                    to="/orders" 
                                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors duration-300 font-medium"
                                >
                                    Hi, {user?.name?.split(' ')[0] || 'User'}
                                </Link>
                                <button
                                    onClick={logout}
                                    className="text-sm font-semibold text-gray-600 hover:text-gray-900 transition-colors duration-300"
                                >
                                    Log Out
                                </button>
                            </div>
                        )}

                        {/* Mobile hamburger */}
                        <button
                            className="lg:hidden p-2 text-gray-700 hover:text-primary hover:bg-gray-50 rounded-full transition-all duration-300"
                            onClick={() => setMenuOpen((v) => !v)}
                            aria-label="Toggle menu"
                        >
                            {menuOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div
                className={`fixed inset-0 z-40 lg:hidden ${menuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
                aria-hidden={!menuOpen}
            >
                <button
                    type="button"
                    aria-label="Close menu"
                    onClick={() => setMenuOpen(false)}
                    className={`absolute inset-0 bg-black/20 transition-opacity duration-300 ${menuOpen ? 'opacity-100' : 'opacity-0'}`}
                />

                <aside
                    className={`absolute top-0 right-0 h-full w-[85vw] max-w-sm glass-strong pt-20 px-6 pb-8 flex flex-col gap-6 will-change-transform transition-transform duration-300 ease-out ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}
                >
                    <div className="flex-1 flex flex-col gap-6">
                        {NAV_LINKS.map(({ label, to }) => (
                            <Link
                                key={to}
                                to={to}
                                onClick={() => setMenuOpen(false)}
                                className="text-2xl font-bold text-gray-900 hover:text-primary transition-colors duration-300 border-b border-gray-100 pb-4"
                            >
                                {label}
                            </Link>
                        ))}
                    </div>
                    <div className="border-t border-gray-200 pt-6 space-y-4">
                        {!isAuthenticated && (
                            <Link
                                to="/login"
                                onClick={() => setMenuOpen(false)}
                                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-full bg-primary text-white hover:bg-primary-hover hover:shadow-lg hover:-translate-y-0.5 active:scale-95 text-center transition-transform"
                            >
                                Sign In
                            </Link>
                        )}
                        {isAuthenticated && (
                            <>
                                <Link
                                    to="/orders"
                                    onClick={() => setMenuOpen(false)}
                                    className="block text-lg font-semibold text-primary text-center"
                                >
                                    Hi, {user?.name?.split(' ')[0] || 'User'}
                                </Link>
                                <button
                                    onClick={() => {
                                        logout();
                                        setMenuOpen(false);
                                    }}
                                    className="block w-full text-lg font-semibold text-gray-700 text-left hover:text-gray-900 transition-colors duration-300"
                                >
                                    Log Out
                                </button>
                            </>
                        )}
                    </div>
                </aside>
            </div>
        </>
    );
}