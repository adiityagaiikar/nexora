import { Link } from 'react-router-dom';
import { Github, Instagram, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="border-t border-gray-200 bg-white/80 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                    <div className="md:col-span-2">
                        <p className="text-gray-900 font-black tracking-tight text-2xl">NEXORA</p>
                        <p className="text-sm text-gray-500 mt-2 max-w-md">
                            Premium peripherals and workstation gear — engineered for speed, designed for daily use.
                        </p>
                        <div className="mt-6 flex items-center gap-3">
                            <a
                                href="mailto:support@nexora.in"
                                className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-gray-900 transition-colors"
                            >
                                <Mail size={16} />
                                support@nexora.in
                            </a>
                        </div>
                        <div className="mt-6 flex items-center gap-3">
                            <a
                                href="https://github.com/"
                                target="_blank"
                                rel="noreferrer"
                                className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:text-gray-900 hover:border-gray-300 transition-colors"
                                aria-label="GitHub"
                            >
                                <Github size={18} />
                            </a>
                            <a
                                href="https://www.linkedin.com/"
                                target="_blank"
                                rel="noreferrer"
                                className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:text-gray-900 hover:border-gray-300 transition-colors"
                                aria-label="LinkedIn"
                            >
                                <Linkedin size={18} />
                            </a>
                            <a
                                href="https://www.instagram.com/"
                                target="_blank"
                                rel="noreferrer"
                                className="w-10 h-10 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:text-gray-900 hover:border-gray-300 transition-colors"
                                aria-label="Instagram"
                            >
                                <Instagram size={18} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <p className="text-xs font-mono tracking-widest uppercase text-gray-400 mb-4">Shop</p>
                        <nav className="flex flex-col gap-3 text-sm text-gray-600">
                            <Link to="/catalog" className="hover:text-gray-900 transition-colors">Catalog</Link>
                            <Link to="/compare" className="hover:text-gray-900 transition-colors">Compare</Link>
                            <Link to="/cart" className="hover:text-gray-900 transition-colors">Cart</Link>
                            <Link to="/orders" className="hover:text-gray-900 transition-colors">Order History</Link>
                        </nav>
                    </div>

                    <div>
                        <p className="text-xs font-mono tracking-widest uppercase text-gray-400 mb-4">Company</p>
                        <nav className="flex flex-col gap-3 text-sm text-gray-600">
                            <Link to="/brand-story" className="hover:text-gray-900 transition-colors">Our Story</Link>
                            <Link to="/environment" className="hover:text-gray-900 transition-colors">Environment</Link>
                            <Link to="/support" className="hover:text-gray-900 transition-colors">Support</Link>
                            <Link to="/track-order" className="hover:text-gray-900 transition-colors">Track Order</Link>
                        </nav>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <p className="text-xs text-gray-400">© {new Date().getFullYear()} NEXORA. All rights reserved.</p>
                    <p className="text-xs text-gray-400">
                        Built for performance. Animations use transform/opacity for smoothness.
                    </p>
                </div>
            </div>
        </footer>
    );
}
