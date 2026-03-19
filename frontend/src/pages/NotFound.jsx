import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Home, Search, Package } from 'lucide-react';

export default function NotFound() {
    return (
        <section className="min-h-screen bg-gray-50 pt-28 px-6 flex items-center">
            <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
                <div className="bg-white border border-gray-200 rounded-2xl p-12 md:p-16 text-center shadow-soft">
                    {/* 404 Icon */}
                    <div className="w-24 h-24 rounded-3xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-8 animate-scale-in">
                        <Compass size={40} className="text-primary" />
                    </div>
                    
                    {/* 404 Badge */}
                    <div className="inline-flex items-center px-4 py-2 rounded-full bg-gray-100 border border-gray-200 mb-6">
                        <span className="text-2xl font-black text-gray-400">404</span>
                    </div>
                    
                    {/* Main Content */}
                    <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4 text-gray-900">Page Not Found</h1>
                    <p className="text-base text-gray-600 max-w-2xl mx-auto mb-12">
                        The page you are looking for has moved, expired, or never existed. 
                        Don't worry - let's get you back to exploring our premium tech gear collection.
                    </p>
                    
                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                        <Link to="/catalog" className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold rounded-full transition-all duration-300 bg-primary text-white hover:bg-primary-hover hover:shadow-xl hover:-translate-y-0.5 active:scale-95 shadow-lg">
                            <Package size={18} />
                            Browse Catalog
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link to="/" className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold rounded-full transition-all duration-300 bg-white text-gray-900 border border-gray-200 hover:border-gray-300 hover:shadow-md active:scale-95">
                            <Home size={18} />
                            Go Home
                        </Link>
                    </div>
                    
                    {/* Helpful Links */}
                    <div className="border-t border-gray-100 pt-12">
                        <p className="text-xs font-mono tracking-widest uppercase text-gray-400 mb-6">Looking for something specific?</p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <Link 
                                to="/catalog?category=Mice" 
                                className="bg-white border border-gray-200 rounded-2xl p-4 text-center group transition-all duration-300 hover:border-gray-300 hover:shadow-xl hover:-translate-y-1"
                            >
                                <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/10 transition-colors">
                                    <Package size={20} className="text-gray-600 group-hover:text-primary transition-colors" />
                                </div>
                                <p className="text-sm font-medium text-gray-900 group-hover:text-primary transition-colors">
                                    Gaming Mice
                                </p>
                            </Link>
                            
                            <Link 
                                to="/catalog?category=Keyboards" 
                                className="bg-white border border-gray-200 rounded-2xl p-4 text-center group transition-all duration-300 hover:border-gray-300 hover:shadow-xl hover:-translate-y-1"
                            >
                                <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/10 transition-colors">
                                    <Package size={20} className="text-gray-600 group-hover:text-primary transition-colors" />
                                </div>
                                <p className="text-sm font-medium text-gray-900 group-hover:text-primary transition-colors">
                                    Mechanical Keyboards
                                </p>
                            </Link>
                            
                            <Link 
                                to="/catalog?category=Audio" 
                                className="bg-white border border-gray-200 rounded-2xl p-4 text-center group transition-all duration-300 hover:border-gray-300 hover:shadow-xl hover:-translate-y-1"
                            >
                                <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/10 transition-colors">
                                    <Package size={20} className="text-gray-600 group-hover:text-primary transition-colors" />
                                </div>
                                <p className="text-sm font-medium text-gray-900 group-hover:text-primary transition-colors">
                                    Premium Audio
                                </p>
                            </Link>
                        </div>
                    </div>
                    
                    {/* Search Suggestion */}
                    <div className="mt-12 p-6 bg-gray-50 rounded-2xl border border-gray-100">
                        <div className="flex items-center justify-center gap-3 text-gray-600">
                            <Search size={18} />
                            <p className="text-sm">
                                Try using the search bar at the top of the page to find what you're looking for
                            </p>
                        </div>
                    </div>
                </div>
                
                {/* Bottom Help Text */}
                <div className="text-center mt-8">
                    <p className="text-sm text-gray-500">
                        If you believe this is an error, please contact our support team
                    </p>
                </div>
            </div>
        </section>
    );
}
