// src/pages/Cart.jsx
// Author: Aditya Gaikar | Project: NEXORA
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Trash2, Minus, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Cart() {
    const { items, itemCount, subtotal, removeItem, updateQuantity } = useCart();
    const formatPrice = (p) => `₹${Number(p || 0).toLocaleString('en-IN')}`;

    if (items.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 bg-gray-50">
                <div className="w-20 h-20 rounded-3xl bg-white border border-gray-200 flex items-center justify-center mb-8 shadow-soft">
                    <ShoppingBag size={32} className="text-gray-400" />
                </div>
                <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4 text-gray-900">Your cart is feeling light</h1>
                <p className="text-base text-gray-600 mb-12 max-w-md">
                    Explore our premium tech gear and build your perfect setup. Every piece is crafted for excellence.
                </p>
                <Link
                    to="/catalog"
                    className="group inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold rounded-full transition-all duration-300 bg-primary text-white hover:bg-primary-hover hover:shadow-xl hover:-translate-y-0.5 active:scale-95 shadow-lg"
                >
                    Explore Collection
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                
                {/* Featured suggestions */}
                <div className="mt-16 w-full max-w-2xl">
                    <p className="text-xs font-mono tracking-widest uppercase text-gray-400 mb-6">You might also like</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {['PRO LYNX V2', 'NEXUS TKL', 'AURA PRO WIRELESS'].map((item, index) => (
                            <Link
                                key={item}
                                to="/catalog"
                                className="bg-white border border-gray-200 rounded-2xl p-4 text-center group transition-all duration-300 hover:border-gray-300 hover:shadow-xl hover:-translate-y-1"
                            >
                                <div className="skeleton h-20 w-20 rounded-xl mx-auto mb-3" />
                                <p className="text-sm font-medium text-gray-900 group-hover:text-primary transition-colors">
                                    {item}
                                </p>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-28 pb-24 px-6 md:px-12 max-w-6xl mx-auto bg-gray-50">
            <div className="mb-10">
                <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2 text-gray-900">
                    Shopping Bag
                </h1>
                <p className="text-base text-gray-600">
                    {itemCount} {itemCount === 1 ? 'item' : 'items'} ready for checkout
                </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-10">
                {/* Items */}
                <div className="lg:col-span-2 space-y-4">
                    {items.map((item, index) => (
                        <div
                            key={item.id}
                            className="bg-white border border-gray-200 rounded-2xl flex gap-5 p-6 transition-all duration-300 hover:border-gray-300 hover:shadow-xl hover:-translate-y-1 animate-fade-in"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="w-24 h-24 rounded-xl bg-gray-50 overflow-hidden shrink-0">
                                <img 
                                    src={item.image} 
                                    alt={item.name} 
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                                />
                            </div>
                            <div className="flex-1">
                                <p className="text-xs font-mono tracking-widest uppercase text-gray-400 mb-2">
                                    {item.category || item.type || 'Gear'}
                                </p>
                                <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-1">
                                    {item.name}
                                </h3>
                                <p className="text-lg font-semibold text-primary mb-3">
                                    {formatPrice(item.price)}
                                </p>

                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-300 hover:shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                                        disabled={item.quantity <= 1}
                                    >
                                        <Minus size={14} />
                                    </button>
                                    <span className="font-mono text-sm w-8 text-center text-gray-900 font-semibold">
                                        {item.quantity}
                                    </span>
                                    <button
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-300 hover:shadow-sm"
                                    >
                                        <Plus size={14} />
                                    </button>
                                    <button
                                        onClick={() => removeItem(item.id)}
                                        className="ml-auto p-2 text-gray-400 hover:text-red-500 transition-colors duration-300 hover:bg-red-50 rounded-full"
                                        aria-label="Remove item"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                            <div className="shrink-0 text-right">
                                <p className="text-xs font-mono tracking-widest uppercase text-gray-500 mb-1">Subtotal</p>
                                <p className="text-xl font-bold text-gray-900">
                                    {formatPrice(item.price * item.quantity)}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                    <div className="bg-white border border-gray-200 rounded-2xl p-6 h-fit sticky top-24 space-y-6 shadow-soft">
                        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900 border-b border-gray-100 pb-4">
                            Order Summary
                        </h2>
                        
                        <div className="space-y-3">
                            <div className="flex justify-between text-base text-gray-600">
                                <span>Subtotal</span>
                                <span className="font-semibold text-gray-900">{formatPrice(subtotal)}</span>
                            </div>
                            <div className="flex justify-between text-base text-gray-600">
                                <span>Shipping</span>
                                <span className="font-semibold text-green-600">Free</span>
                            </div>
                            <div className="flex justify-between text-base text-gray-600">
                                <span>Tax</span>
                                <span className="font-semibold text-gray-900">Calculated at checkout</span>
                            </div>
                        </div>
                        
                        <div className="border-t border-gray-100 pt-4">
                            <div className="flex justify-between text-lg font-bold text-gray-900">
                                <span>Total</span>
                                <span>{formatPrice(subtotal)}</span>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">Including all taxes</p>
                        </div>
                        
                        <div className="space-y-3">
                            <Link
                                to="/checkout"
                                className="inline-flex items-center justify-center gap-2 w-full text-base py-4 font-semibold rounded-full transition-all duration-300 bg-primary text-white hover:bg-primary-hover hover:shadow-xl hover:-translate-y-0.5 active:scale-95 shadow-lg"
                            >
                                Proceed to Checkout
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link 
                                to="/catalog" 
                                className="w-full inline-flex items-center justify-center gap-2 py-3 text-base font-semibold rounded-full transition-all duration-300 bg-transparent text-gray-700 hover:bg-gray-100 hover:text-gray-900 active:scale-95 text-center"
                            >
                                Continue Shopping
                            </Link>
                        </div>
                        
                        {/* Security badge */}
                        <div className="flex items-center justify-center gap-2 pt-4 border-t border-gray-100">
                            <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                                <svg className="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <span className="text-xs text-gray-500">Secure checkout powered by Stripe</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
