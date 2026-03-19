// src/pages/Checkout.jsx
// Author: Aditya Gaikar | Project: NEXORA
import { useState } from 'react';
import { CreditCard, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { apiRequest, jsonRequestOptions } from '../services/api';

const formatINR = (n) => '₹' + Number(n || 0).toLocaleString('en-IN');

export default function Checkout() {
    const { items, subtotal, clearCart } = useCart();
    const { token } = useAuth();
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [checkoutError, setCheckoutError] = useState('');
    const [invoice, setInvoice] = useState(null);

    const handlePaymentSubmit = async (e) => {
        e.preventDefault();
        setCheckoutError('');

        if (items.length === 0) {
            setCheckoutError('Your cart is empty. Add products before checkout.');
            return;
        }

        const authToken = token || localStorage.getItem('nexora_token');
        if (!authToken) {
            setCheckoutError('Please sign in before placing your order.');
            return;
        }

        setIsProcessing(true);

        try {
            const payload = {
                items: items.map((item) => ({
                    productId: item.id,
                    quantity: Number(item.quantity) || 1,
                })),
            };

            const data = await apiRequest(
                '/api/orders/checkout',
                jsonRequestOptions('POST', payload, { token: authToken, includeAuth: true })
            );

            setInvoice(data?.invoice || null);
            clearCart();
            toast.success('Payment completed. Your order is confirmed.');
            setIsSuccess(true);
        } catch (error) {
            const message = error.message || 'Something went wrong during checkout.';
            setCheckoutError(message);
            toast.error(message);
        } finally {
            setIsProcessing(false);
        }
    };

    if (items.length === 0 && !isSuccess) {
        return (
            <div className="min-h-screen bg-[#f5f6f8] flex flex-col items-center justify-center text-center px-6 pt-20">
                <div className="w-16 h-16 rounded-2xl bg-white border border-gray-200 flex items-center justify-center mb-6">
                    <ShieldCheck size={28} className="text-gray-400" />
                </div>
                <h1 className="text-4xl font-black text-gray-900 mb-3">Your cart is feeling a bit light</h1>
                <p className="text-gray-500 mb-8 max-w-sm">
                    Add a few essentials before you proceed to secure checkout.
                </p>
                <Link
                    to="/catalog"
                    className="bg-[#0071e3] hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-full transition-colors"
                >
                    Return to Catalog
                </Link>
            </div>
        );
    }

    if (isSuccess) {
        return (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center text-center px-6 pt-20">
                <CheckCircle2 size={64} className="text-green-500 mb-6" />
                <h1 className="text-4xl font-black text-gray-900 mb-3">Order Placed!</h1>
                <p className="text-gray-500 mb-8 max-w-sm">
                    Thank you for your purchase. You'll receive a confirmation email shortly.
                </p>
                {invoice && (
                    <div className="mb-8 text-sm text-gray-600 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3">
                        <p>Order ID: <span className="font-semibold text-gray-900">{invoice.orderId}</span></p>
                        <p>Total Paid: <span className="font-semibold text-gray-900">{formatINR(invoice.totalAmount)}</span></p>
                    </div>
                )}
                <Link
                    to="/catalog"
                    className="bg-[#0071e3] hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-full transition-colors"
                >
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-[#f5f5f7] min-h-screen pt-28 pb-24 px-6 md:px-12">
            <div className="max-w-6xl mx-auto">

                <div className="mb-10">
                    <h1 className="text-4xl font-black tracking-tight text-gray-900 mb-2">Secure Checkout</h1>
                    <p className="text-gray-500 flex items-center gap-2 text-sm">
                        <ShieldCheck size={16} className="text-green-500" /> 256-bit SSL Encryption · Powered by Razorpay
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8">

                    {/* Payment Form */}
                    <section>
                        <form onSubmit={handlePaymentSubmit} className="space-y-6 bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
                            <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-4">Payment Details</h2>

                            {checkoutError && (
                                <div className="text-sm text-red-700 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                                    {checkoutError}
                                </div>
                            )}

                            <div>
                                <label className="block text-xs font-semibold text-gray-500 mb-2 tracking-wide">CARDHOLDER NAME</label>
                                <input
                                    type="text"
                                    required
                                    defaultValue="Aditya Gaikar"
                                    className="w-full bg-[#f5f5f7] border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-gray-500 mb-2 tracking-wide">CARD NUMBER</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        required
                                        placeholder="0000 0000 0000 0000"
                                        className="w-full bg-[#f5f5f7] border border-gray-200 rounded-xl px-4 py-3 pl-12 text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all font-mono tracking-widest"
                                    />
                                    <CreditCard size={18} className="absolute left-4 top-3.5 text-gray-400" />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 mb-2 tracking-wide">EXPIRY DATE</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="MM/YY"
                                        className="w-full bg-[#f5f5f7] border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all font-mono"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 mb-2 tracking-wide">CVV</label>
                                    <input
                                        type="password"
                                        required
                                        placeholder="•••"
                                        maxLength="4"
                                        className="w-full bg-[#f5f5f7] border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all font-mono"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isProcessing || items.length === 0}
                                className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 ${isProcessing
                                        ? 'bg-blue-200 text-blue-400 cursor-wait'
                                        : 'bg-[#0071e3] hover:bg-blue-700 text-white shadow-lg shadow-blue-200'
                                    }`}
                            >
                                {isProcessing ? 'Processing...' : `Pay ${formatINR(subtotal)}`}
                            </button>

                            <p className="text-xs text-gray-400 text-center">
                                By placing this order, you agree to NEXORA's Terms and Privacy Policy.
                            </p>
                        </form>
                    </section>

                    {/* Order Summary */}
                    <aside className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm h-fit sticky top-28">
                        <h3 className="text-lg font-bold text-gray-900 mb-5">Order Summary</h3>

                        {/* Items */}
                        <div className="space-y-4 mb-5">
                            {(items.length > 0 ? items : []).map((item) => (
                                <div key={item.id} className="flex gap-3">
                                    <div className="w-14 h-14 bg-[#f5f5f7] rounded-xl overflow-hidden shrink-0">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-semibold text-gray-900 text-sm">{item.name}</p>
                                        <p className="text-gray-400 text-xs">Qty: {item.quantity || 1}</p>
                                        <p className="text-blue-600 font-medium text-sm">{formatINR(item.price)}</p>
                                    </div>
                                </div>
                            ))}
                            {items.length === 0 && (
                                <p className="text-sm text-gray-500">Your cart is empty.</p>
                            )}
                        </div>

                        <div className="space-y-2 text-sm border-t border-gray-100 pt-4">
                            <div className="flex justify-between text-gray-500">
                                <span>Subtotal</span>
                                <span className="text-gray-900 font-medium">{formatINR(subtotal)}</span>
                            </div>
                            <div className="flex justify-between text-gray-500">
                                <span>Shipping</span>
                                <span className="text-green-600 font-medium">FREE</span>
                            </div>
                            <div className="flex justify-between text-gray-500">
                                <span>GST (18%)</span>
                                <span className="text-gray-900 font-medium">{formatINR(Math.round(subtotal * 0.18))}</span>
                            </div>
                            <div className="flex justify-between text-gray-900 font-black text-lg pt-3 border-t border-gray-100 mt-3">
                                <span>Total</span>
                                <span className="text-[#0071e3]">{formatINR(Math.round(subtotal * 1.18))}</span>
                            </div>
                        </div>
                    </aside>

                </div>
            </div>
        </div>
    );
}