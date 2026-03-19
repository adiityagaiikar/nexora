// src/pages/TrackOrder.jsx
// Author: Aditya Gaikar | Project: NEXORA
import { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Package, Truck, CheckCircle2, Search, MapPin, Clock } from 'lucide-react';

const STEPS = [
    { icon: Package, label: 'Order Placed', desc: 'Payment confirmed & order queued for packing.' },
    { icon: Package, label: 'Processing', desc: 'Your items are being quality-checked and packed.' },
    { icon: Truck, label: 'Shipped', desc: 'Out for delivery with our logistics partner.' },
    { icon: MapPin, label: 'Out for Delivery', desc: 'Your order is with the local delivery agent.' },
    { icon: CheckCircle2, label: 'Delivered', desc: 'Package delivered. Enjoy your new gear!' },
];

// Demo data
const DEMO_ORDERS = {
    'NX-2024-001': { step: 4, eta: 'Delivered on Mar 15, 2026', city: 'Mumbai, MH', product: 'PRO LYNX V2', price: '₹12,999' },
    'NX-2024-002': { step: 2, eta: 'Expected Mar 20, 2026', city: 'Pune, MH', product: 'NEXUS TKL', price: '₹17,999' },
    'NX-2024-003': { step: 1, eta: 'Expected Mar 22, 2026', city: 'Bengaluru, KA', product: 'NOVA 27 QHD', price: '₹32,999' },
};

export default function TrackOrder() {
    const [input, setInput] = useState('');
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');
    const containerRef = useRef(null);
    const progressRef = useRef(null);

    useGSAP(() => {
        gsap.from('.track-hero', { y: 40, opacity: 0, duration: 0.8, ease: 'power3.out' });
    }, { scope: containerRef });

    const handleSearch = (e) => {
        e.preventDefault();
        const key = input.trim().toUpperCase();
        if (DEMO_ORDERS[key]) {
            setError('');
            setResult({ id: key, ...DEMO_ORDERS[key] });
            setTimeout(() => animateProgress(DEMO_ORDERS[key].step), 100);
        } else {
            setResult(null);
            setError(`Order "${input}" not found. Try: NX-2024-001, NX-2024-002, or NX-2024-003`);
        }
    };

    const animateProgress = (activeStep) => {
        if (!progressRef.current) return;

        // Animate each step dot
        STEPS.forEach((_, i) => {
            gsap.fromTo(`.step-dot-${i}`,
                { scale: 0, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.7)', delay: i * 0.12 }
            );
            if (i <= activeStep) {
                gsap.to(`.step-dot-${i}`, { backgroundColor: '#0071e3', duration: 0.3, delay: i * 0.12 + 0.2 });
            }
        });

        // Animate connecting line
        gsap.fromTo('.progress-fill',
            { width: '0%' },
            {
                width: `${Math.min((activeStep / (STEPS.length - 1)) * 100, 100)}%`,
                duration: 1,
                ease: 'power2.out',
                delay: 0.2
            }
        );

        // Animate info cards
        gsap.from('.step-card', {
            y: 30, opacity: 0, stagger: 0.08, duration: 0.5, ease: 'power3.out', delay: 0.5
        });

        gsap.from('.order-summary-card', {
            y: 20, opacity: 0, duration: 0.6, ease: 'power3.out', delay: 0.3
        });
    };

    return (
        <div ref={containerRef} className="bg-[#f5f5f7] min-h-screen pt-20">
            <div className="max-w-3xl mx-auto px-6 py-16">

                {/* Hero */}
                <div className="track-hero text-center mb-12">
                    <p className="text-blue-600 font-mono text-xs tracking-widest uppercase mb-3">ORDER TRACKING</p>
                    <h1 className="text-6xl font-black tracking-tight text-gray-900 mb-4">Track Your Order.</h1>
                    <p className="text-gray-500 text-lg font-light">Enter your NEXORA order ID for real-time status.</p>
                </div>

                {/* Search Form */}
                <form onSubmit={handleSearch} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm mb-8">
                    <label className="block text-xs font-semibold text-gray-500 mb-2 tracking-wide">ORDER ID</label>
                    <div className="flex gap-3">
                        <input
                            type="text"
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            placeholder="e.g. NX-2024-001"
                            className="flex-1 bg-[#f5f5f7] border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all font-mono"
                        />
                        <button
                            type="submit"
                            className="bg-[#0071e3] hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-colors"
                        >
                            <Search size={16} /> Track
                        </button>
                    </div>
                    {error && <p className="text-red-500 text-sm mt-3">{error}</p>}
                    <p className="text-gray-400 text-xs mt-3">
                        Demo IDs: <code className="bg-gray-100 px-1 rounded">NX-2024-001</code>&nbsp;
                        <code className="bg-gray-100 px-1 rounded">NX-2024-002</code>&nbsp;
                        <code className="bg-gray-100 px-1 rounded">NX-2024-003</code>
                    </p>
                </form>

                {/* Result */}
                {result && (
                    <div ref={progressRef}>

                        {/* Order Summary */}
                        <div className="order-summary-card bg-white rounded-2xl border border-gray-200 p-6 shadow-sm mb-6 flex items-center gap-4">
                            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                                <Package size={22} className="text-blue-600" />
                            </div>
                            <div className="flex-1">
                                <p className="font-bold text-gray-900">{result.product}</p>
                                <p className="text-gray-400 text-sm">Order #{result.id} · {result.price}</p>
                            </div>
                            <div className="text-right">
                                <div className="flex items-center gap-1.5 text-gray-500 text-sm">
                                    <Clock size={14} />
                                    {result.eta}
                                </div>
                                <div className="flex items-center gap-1.5 text-gray-400 text-sm mt-1">
                                    <MapPin size={14} />
                                    {result.city}
                                </div>
                            </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
                            <h3 className="font-bold text-gray-900 mb-8">Shipment Progress</h3>

                            {/* Track Line */}
                            <div className="relative mb-10">
                                <div className="h-1.5 bg-gray-100 rounded-full relative overflow-hidden">
                                    <div className="progress-fill h-full bg-[#0071e3] rounded-full w-0" />
                                </div>
                                <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between px-0">
                                    {STEPS.map((_, i) => (
                                        <div
                                            key={i}
                                            className={`step-dot-${i} w-4 h-4 rounded-full border-2 border-white shadow ${i <= result.step ? 'bg-blue-600' : 'bg-gray-200'}`}
                                            style={{ transform: 'scale(0)', opacity: 0 }}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Step Labels */}
                            <div className="grid grid-cols-5 gap-2">
                                {STEPS.map(({ icon: Icon, label, desc }, i) => (
                                    <div
                                        key={i}
                                        className={`step-card text-center ${i <= result.step ? 'opacity-100' : 'opacity-40'}`}
                                    >
                                        <div className={`w-10 h-10 rounded-2xl mx-auto mb-2 flex items-center justify-center ${i <= result.step ? 'bg-blue-50' : 'bg-gray-100'}`}>
                                            <Icon size={18} className={i <= result.step ? 'text-blue-600' : 'text-gray-400'} />
                                        </div>
                                        <p className={`text-xs font-bold leading-tight ${i === result.step ? 'text-blue-600' : 'text-gray-700'}`}>{label}</p>
                                        <p className="text-[10px] text-gray-400 mt-0.5 leading-tight hidden md:block">{desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
