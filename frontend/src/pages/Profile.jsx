// src/pages/Profile.jsx
// Author: Aditya Gaikar | Project: NEXORA
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
    User, Package, MapPin, Shield, ChevronRight,
    Truck, CheckCircle2, Clock, ArrowUpRight, LogOut
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const MOCK_USER = {
    name: 'Aditya Gaikar',
    email: 'aditya@iitb.ac.in',
    joinDate: 'February 2025',
    tier: 'NEXORA PRO',
};

const MOCK_ORDERS = [
    {
        id: 'NXR-88241',
        date: 'Mar 15, 2026',
        item: 'PRO LYNX V2 — Wireless Gaming Mouse',
        image: 'https://images.unsplash.com/photo-1615663245857-ac93100316e6?q=80&w=200&auto=format&fit=crop',
        price: '$149.99',
        status: 'shipped',
        eta: 'Arriving Mar 20',
        progress: 75,
    },
    {
        id: 'NXR-77190',
        date: 'Feb 28, 2026',
        item: 'APEX TKL — Mechanical Keyboard',
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=200&auto=format&fit=crop',
        price: '$229.99',
        status: 'delivered',
        eta: 'Delivered Feb 14 — Right on time.',
        progress: 100,
    },
    {
        id: 'NXR-60044',
        date: 'Jan 10, 2026',
        item: 'VELA IEM — Precision In-Ear Monitors',
        image: 'https://images.unsplash.com/photo-1606400082777-ef05f3c5cde2?q=80&w=200&auto=format&fit=crop',
        price: '$89.99',
        status: 'delivered',
        eta: 'Delivered Jan 16.',
        progress: 100,
    },
];

const STATUS_CONFIG = {
    shipped: { label: 'SHIPPED', icon: Truck, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
    delivered: { label: 'DELIVERED', icon: CheckCircle2, color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/20' },
    processing: { label: 'PROCESSING', icon: Clock, color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20' },
};

export default function Profile() {
    const containerRef = useRef(null);

    useGSAP(() => {
        // Stagger fade-in for stat cards
        gsap.fromTo('.profile-stat',
            { opacity: 0, y: 24 },
            {
                opacity: 1, y: 0, stagger: 0.1, duration: 0.7,
                ease: 'power3.out', delay: 0.2
            }
        );

        // Order cards scroll in
        gsap.utils.toArray('.order-card').forEach((card) => {
            gsap.fromTo(card,
                { opacity: 0, x: -30 },
                {
                    opacity: 1, x: 0, duration: 0.6, ease: 'power3.out',
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 88%',
                    }
                }
            );
        });
    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="bg-[#050505] min-h-screen text-white pt-28 pb-24">
            <div className="max-w-5xl mx-auto px-6">

                {/* ─── Profile Header ─── */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-14">
                    <div className="flex items-center gap-5">
                        {/* Avatar */}
                        <div className="relative w-16 h-16 rounded-2xl bg-linear-to-br from-orange-600 to-red-700 flex items-center justify-center shadow-[0_0_30px_rgba(234,88,12,0.35)] shrink-0">
                            <span className="text-2xl font-black">{MOCK_USER.name.charAt(0)}</span>
                            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-[#050505]" />
                        </div>
                        <div>
                            <p className="text-xs font-mono text-orange-500 tracking-[0.2em] mb-1">{MOCK_USER.tier}</p>
                            <h1 className="text-3xl font-black tracking-tight">{MOCK_USER.name}</h1>
                            <p className="text-gray-500 text-sm mt-0.5">{MOCK_USER.email}</p>
                        </div>
                    </div>
                    <button className="flex items-center gap-2 text-sm text-gray-500 hover:text-red-400 border border-white/10 hover:border-red-500/30 px-4 py-2 rounded-full transition-all duration-200">
                        <LogOut size={15} /> Sign Out
                    </button>
                </div>

                {/* ─── Stat Cards ─── */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
                    {[
                        { label: 'ORDERS PLACED', value: '3', icon: Package },
                        { label: 'MEMBER SINCE', value: MOCK_USER.joinDate, icon: Shield },
                        { label: 'TOTAL SPENT', value: '$469.97', icon: ArrowUpRight },
                        { label: 'SAVED ADDRESS', value: 'Mumbai, IN', icon: MapPin },
                    ].map(({ label, value, icon: Icon }) => (
                        <div key={label} className="profile-stat bg-white/3 border border-white/5 rounded-2xl p-5 hover:border-orange-500/20 transition-colors group">
                            <Icon size={18} className="text-gray-600 group-hover:text-orange-500 transition-colors mb-3" />
                            <p className="text-xs font-mono text-gray-600 tracking-widest mb-1">{label}</p>
                            <p className="text-lg font-bold text-white">{value}</p>
                        </div>
                    ))}
                </div>

                {/* ─── Order History ─── */}
                <section>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-black tracking-tight">Order History</h2>
                        <span className="text-xs font-mono text-gray-600">{MOCK_ORDERS.length} ORDERS</span>
                    </div>

                    <div className="space-y-5">
                        {MOCK_ORDERS.map((order) => {
                            const cfg = STATUS_CONFIG[order.status];
                            const StatusIcon = cfg.icon;
                            return (
                                <div key={order.id} className="order-card bg-[#0a0a0a] border border-white/5 rounded-2xl p-5 md:p-6 hover:border-white/10 transition-all duration-300">
                                    <div className="flex flex-col md:flex-row gap-5">
                                        {/* Product Thumbnail */}
                                        <div className="w-20 h-20 rounded-xl bg-black border border-white/5 overflow-hidden shrink-0">
                                            <img src={order.image} alt={order.item} className="w-full h-full object-contain p-2 opacity-80" />
                                        </div>

                                        {/* Order Info */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                                                <div>
                                                    <p className="font-bold text-white leading-tight">{order.item}</p>
                                                    <p className="text-xs font-mono text-gray-600 mt-1">ORDER #{order.id} · {order.date}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-bold text-orange-500">{order.price}</p>
                                                </div>
                                            </div>

                                            {/* Status Badge */}
                                            <div className={`inline-flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-full border ${cfg.bg} ${cfg.border} ${cfg.color} mb-3`}>
                                                <StatusIcon size={12} />
                                                {cfg.label}
                                            </div>

                                            <p className="text-sm text-gray-500">{order.eta}</p>

                                            {/* Progress Bar */}
                                            {order.status === 'shipped' && (
                                                <div className="mt-4">
                                                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                                                        <div
                                                            className="h-full bg-linear-to-r from-orange-600 to-red-600 rounded-full transition-all duration-1000"
                                                            style={{ width: `${order.progress}%` }}
                                                        />
                                                    </div>
                                                    <div className="flex justify-between text-[10px] font-mono text-gray-700 mt-1">
                                                        <span>ORDERED</span><span>PACKED</span><span>SHIPPED</span><span>ARRIVING</span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* ─── Account Settings Link ─── */}
                <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                        { label: 'Shipping Addresses', desc: 'Manage your saved locations', icon: MapPin },
                        { label: 'Account Security', desc: 'Password, 2FA, and sessions', icon: Shield },
                        { label: 'My Profile', desc: 'Update name, avatar, and email', icon: User },
                    ].map(({ label, desc, icon: Icon }) => (
                        <button key={label} className="group flex items-center gap-4 bg-white/3 border border-white/5 hover:border-orange-500/30 rounded-2xl p-5 text-left transition-all duration-200">
                            <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center shrink-0">
                                <Icon size={18} className="text-orange-500" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="font-semibold text-sm text-white">{label}</p>
                                <p className="text-xs text-gray-600 mt-0.5">{desc}</p>
                            </div>
                            <ChevronRight size={16} className="text-gray-700 group-hover:text-orange-500 group-hover:translate-x-1 transition-all" />
                        </button>
                    ))}
                </div>

            </div>
        </div>
    );
}
