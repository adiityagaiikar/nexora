import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock3, Receipt, ArrowRight, Package, Truck, CheckCircle, Eye } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../services/api';
import SkeletonLoader from '../components/common/SkeletonLoader';

const formatINR = (value) => `₹${Number(value || 0).toLocaleString('en-IN')}`;
const formatDate = (value) => new Date(value).toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
});

const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
        case 'delivered':
            return <CheckCircle size={16} className="text-green-500" />;
        case 'shipped':
            return <Truck size={16} className="text-blue-500" />;
        case 'processing':
            return <Package size={16} className="text-amber-500" />;
        default:
            return <Clock3 size={16} className="text-gray-400" />;
    }
};

const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
        case 'delivered':
            return 'text-green-700 bg-green-50 border-green-100';
        case 'shipped':
            return 'text-blue-700 bg-blue-50 border-blue-100';
        case 'processing':
            return 'text-amber-700 bg-amber-50 border-amber-100';
        default:
            return 'text-gray-700 bg-gray-50 border-gray-100';
    }
};

export default function OrderHistory() {
    const { token, isAuthenticated } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!isAuthenticated || !token) {
            setLoading(false);
            return;
        }

        const run = async () => {
            setLoading(true);
            setError('');
            try {
                const data = await apiRequest('/api/orders/my-orders', { includeAuth: true, token });
                setOrders(Array.isArray(data?.orders) ? data.orders : []);
            } catch (err) {
                setError(err.message || 'Unable to load your orders right now.');
            } finally {
                setLoading(false);
            }
        };

        run();
    }, [isAuthenticated, token]);

    if (!isAuthenticated) {
        return (
            <section className="min-h-screen bg-gray-50 pt-28 px-6 flex items-center">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center shadow-soft">
                        <div className="w-16 h-16 rounded-2xl bg-gray-50 border border-gray-200 flex items-center justify-center mx-auto mb-6">
                            <Receipt size={28} className="text-gray-400" />
                        </div>
                        <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-4 text-gray-900">Your Orders</h1>
                        <p className="text-base text-gray-600 mb-8">Sign in to view your full order history and invoices.</p>
                        <Link to="/login" className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-full transition-all duration-300 bg-primary text-white hover:bg-primary-hover hover:shadow-lg hover:-translate-y-0.5 active:scale-95">
                            Sign In
                            <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="min-h-screen bg-gray-50 pt-28 pb-20 px-6">
            <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
                <div className="mb-12">
                    <p className="text-xs font-mono tracking-widest uppercase text-gray-400 mb-3">Order Ledger</p>
                    <h1 className="text-4xl md:text-5xl font-black tracking-tight text-gray-900">Order History</h1>
                    <p className="text-base text-gray-600 mt-2">Track and manage all your NEXORA orders in one place</p>
                </div>

                {loading && (
                    <div className="space-y-6">
                        <SkeletonLoader type="cart-item" count={3} />
                    </div>
                )}

                {!loading && error && (
                    <div className="bg-red-50 border border-red-100 rounded-2xl p-6 text-red-700">
                        <p className="font-medium">{error}</p>
                    </div>
                )}

                {!loading && !error && orders.length === 0 && (
                    <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center shadow-soft">
                        <div className="w-20 h-20 rounded-3xl bg-gray-50 border border-gray-200 flex items-center justify-center mx-auto mb-8">
                            <Receipt size={36} className="text-gray-400" />
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-4 text-gray-900">No orders yet</h2>
                        <p className="text-base text-gray-600 mb-8 max-w-md mx-auto">
                            When you place your first order, it will appear here. Start exploring our premium tech gear collection.
                        </p>
                        <Link to="/catalog" className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-full transition-all duration-300 bg-primary text-white hover:bg-primary-hover hover:shadow-lg hover:-translate-y-0.5 active:scale-95">
                            Browse Catalog
                            <ArrowRight size={16} />
                        </Link>
                    </div>
                )}

                {!loading && !error && orders.length > 0 && (
                    <div className="space-y-6">
                        {orders.map((order, index) => (
                            <article 
                                key={order.order_id} 
                                className="bg-white border border-gray-200 rounded-2xl p-8 transition-all duration-300 hover:border-gray-300 hover:shadow-xl hover:-translate-y-1 animate-fade-in"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                {/* Order Header */}
                                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6">
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-3">
                                            <p className="text-xs font-mono tracking-widest uppercase text-gray-400">Order ID</p>
                                            <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(order.status)}`}>
                                                {getStatusIcon(order.status)}
                                                {order.status || 'Processing'}
                                            </span>
                                        </div>
                                        <p className="font-mono text-lg font-semibold text-gray-900">{order.order_id}</p>
                                    </div>
                                    
                                    <div className="flex items-center gap-6">
                                        <div className="text-right">
                                            <p className="text-xs font-mono tracking-widest uppercase text-gray-500">Total Amount</p>
                                            <p className="text-2xl font-black text-gray-900">{formatINR(order.total_amount)}</p>
                                        </div>
                                        <button className="inline-flex items-center justify-center gap-2 p-3 text-sm font-semibold rounded-full transition-all duration-300 bg-transparent text-gray-700 hover:bg-gray-100 hover:text-gray-900 active:scale-95">
                                            <Eye size={18} />
                                        </button>
                                    </div>
                                </div>

                                {/* Order Details */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-gray-100 pt-6">
                                    <div className="space-y-2">
                                        <p className="text-xs font-mono tracking-widest uppercase text-gray-500">Order Date</p>
                                        <p className="text-base text-gray-900 inline-flex items-center gap-2">
                                            <Clock3 size={14} />
                                            {formatDate(order.created_at)}
                                        </p>
                                    </div>
                                    
                                    <div className="space-y-2">
                                        <p className="text-xs font-mono tracking-widest uppercase text-gray-500">Payment Method</p>
                                        <p className="text-base text-gray-900">{order.payment_method || 'Online Payment'}</p>
                                    </div>
                                    
                                    <div className="space-y-2">
                                        <p className="text-xs font-mono tracking-widest uppercase text-gray-500">Delivery Address</p>
                                        <p className="text-base text-gray-900 truncate">
                                            {order.delivery_address || 'Address not available'}
                                        </p>
                                    </div>
                                </div>

                                {/* Order Items Preview */}
                                {order.items && order.items.length > 0 && (
                                    <div className="mt-6 pt-6 border-t border-gray-100">
                                        <p className="text-xs font-mono tracking-widest uppercase text-gray-500 mb-3">Items ({order.items.length})</p>
                                        <div className="flex flex-wrap gap-3">
                                            {order.items.slice(0, 3).map((item, itemIndex) => (
                                                <div key={itemIndex} className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-lg">
                                                    <div className="w-8 h-8 bg-gray-200 rounded-md overflow-hidden">
                                                        <img 
                                                            src={item.image || 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=100&q=80'} 
                                                            alt={item.name}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-900 truncate max-w-[120px]">{item.name}</p>
                                                        <p className="text-xs text-gray-500">Qty: {item.quantity || 1}</p>
                                                    </div>
                                                </div>
                                            ))}
                                            {order.items.length > 3 && (
                                                <div className="flex items-center justify-center w-16 h-12 bg-gray-50 rounded-lg">
                                                    <span className="text-sm font-medium text-gray-500">+{order.items.length - 3}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {/* Action Buttons */}
                                <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-6 border-t border-gray-100">
                                    <button className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-full transition-all duration-300 bg-white text-gray-900 border border-gray-200 hover:border-gray-300 hover:shadow-md active:scale-95 flex-1">
                                        <Receipt size={16} />
                                        Download Invoice
                                    </button>
                                    <button className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-full transition-all duration-300 bg-white text-gray-900 border border-gray-200 hover:border-gray-300 hover:shadow-md active:scale-95 flex-1">
                                        <Package size={16} />
                                        Track Order
                                    </button>
                                    {order.status === 'delivered' && (
                                        <button className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-full transition-all duration-300 bg-primary text-white hover:bg-primary-hover hover:shadow-lg hover:-translate-y-0.5 active:scale-95 flex-1">
                                            Shop Again
                                            <ArrowRight size={16} />
                                        </button>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                )}

                {/* Summary Stats */}
                {!loading && !error && orders.length > 0 && (
                    <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center transition-all duration-300">
                            <p className="text-3xl font-black text-primary mb-2">{orders.length}</p>
                            <p className="text-base text-gray-600">Total Orders</p>
                        </div>
                        <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center transition-all duration-300">
                            <p className="text-3xl font-black text-green-600 mb-2">
                                {orders.filter(o => o.status?.toLowerCase() === 'delivered').length}
                            </p>
                            <p className="text-base text-gray-600">Delivered</p>
                        </div>
                        <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center transition-all duration-300">
                            <p className="text-3xl font-black text-gray-900 mb-2">
                                {formatINR(orders.reduce((sum, order) => sum + Number(order.total_amount || 0), 0))}
                            </p>
                            <p className="text-base text-gray-600">Total Spent</p>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
