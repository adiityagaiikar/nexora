// src/components/layout/CartDrawer.jsx
// Author: Aditya Gaikar | Project: NEXORA
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { X, Minus, Plus, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const formatINR = (n) => '₹' + n.toLocaleString('en-IN');

export default function CartDrawer() {
    const { items, itemCount, subtotal, isCartOpen, closeCart, removeItem, updateQuantity } = useCart();
    const overlayRef = useRef(null);

    // Lock body scroll when drawer is open
    useEffect(() => {
        document.body.style.overflow = isCartOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [isCartOpen]);

    // Close on Escape key
    useEffect(() => {
        const handler = (e) => { if (e.key === 'Escape') closeCart(); };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [closeCart]);

    return (
        <>
            {/* Backdrop */}
            <div
                ref={overlayRef}
                onClick={closeCart}
                className={`fixed inset-0 z-[60] bg-black/30 backdrop-blur-sm transition-opacity duration-400 ${
                    isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
            />

            {/* Drawer Panel */}
            <aside
                className={`fixed top-0 right-0 z-[70] h-full w-full max-w-md flex flex-col bg-white border-l border-gray-200 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                    isCartOpen ? 'translate-x-0' : 'translate-x-full'
                }`}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 flex-shrink-0">
                    <div className="flex items-center gap-3">
                        <ShoppingBag size={20} className="text-blue-600" />
                        <h2 className="text-base font-black tracking-tight text-gray-900">YOUR BAG</h2>
                        {itemCount > 0 && (
                            <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                {itemCount}
                            </span>
                        )}
                    </div>
                    <button
                        onClick={closeCart}
                        className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all text-gray-500 hover:text-gray-900 duration-200"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 scrollbar-none">
                    {items.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full gap-4 text-center py-20">
                            <ShoppingBag size={48} className="text-gray-200" />
                            <p className="text-gray-400 text-sm font-mono tracking-widest">YOUR BAG IS EMPTY</p>
                            <button
                                onClick={closeCart}
                                className="mt-2 text-xs text-blue-600 border border-blue-200 rounded-full px-5 py-2 hover:bg-blue-50 transition-colors"
                            >
                                EXPLORE PRODUCTS
                            </button>
                        </div>
                    ) : (
                        items.map((item) => (
                            <div
                                key={item.id}
                                className="flex gap-4 bg-[#f5f5f7] border border-gray-100 rounded-2xl p-4 group hover:border-gray-200 transition-colors"
                            >
                                {/* Product Image */}
                                <div className="w-20 h-20 rounded-xl bg-white overflow-hidden flex-shrink-0 border border-gray-100">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                {/* Product Info */}
                                <div className="flex-1 min-w-0">
                                    <p className="font-bold text-sm text-gray-900 truncate">{item.name}</p>
                                    <p className="text-blue-600 text-sm font-semibold mt-0.5">
                                        {formatINR(item.price)}
                                    </p>

                                    {/* Quantity Control */}
                                    <div className="flex items-center gap-2 mt-3">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center hover:border-blue-400 hover:text-blue-600 transition-all text-gray-500"
                                        >
                                            <Minus size={12} />
                                        </button>
                                        <span className="text-sm font-mono w-5 text-center text-gray-900">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center hover:border-blue-400 hover:text-blue-600 transition-all text-gray-500"
                                        >
                                            <Plus size={12} />
                                        </button>
                                    </div>
                                </div>

                                {/* Line Total + Remove */}
                                <div className="flex flex-col items-end justify-between">
                                    <span className="text-sm font-bold text-gray-900">
                                        {formatINR(item.price * item.quantity)}
                                    </span>
                                    <button
                                        onClick={() => removeItem(item.id)}
                                        className="text-gray-300 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 size={15} />
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {items.length > 0 && (
                    <div className="px-6 py-6 border-t border-gray-100 flex-shrink-0 space-y-4 bg-white">
                        {/* Subtotal */}
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-500">Subtotal</span>
                            <span className="text-gray-900 font-bold text-lg">{formatINR(subtotal)}</span>
                        </div>
                        <p className="text-xs text-gray-400 font-mono -mt-2">
                            SHIPPING & TAXES CALCULATED AT CHECKOUT
                        </p>

                        {/* CTA */}
                        <Link
                            to="/checkout"
                            onClick={closeCart}
                            className="group flex items-center justify-center gap-3 w-full bg-[#0071e3] hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-lg shadow-blue-200"
                        >
                            Proceed to Checkout
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <button
                            onClick={closeCart}
                            className="w-full border border-gray-200 hover:border-gray-300 text-gray-500 hover:text-gray-900 py-3 rounded-xl text-sm transition-all duration-200"
                        >
                            Continue Shopping
                        </button>
                    </div>
                )}
            </aside>
        </>
    );
}
