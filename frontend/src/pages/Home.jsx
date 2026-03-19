// src/pages/Home.jsx
// Author: Aditya Gaikar | Project: NEXORA
import { useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, Zap, Shield, Award, Leaf } from 'lucide-react';
import { useCart } from '../context/CartContext';

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
    { icon: Zap, title: 'Zero-Latency Tech', desc: 'Sub-0.2ms optical switches and 4000Hz polling for tournament-grade performance.' },
    { icon: Shield, title: '2-Year Warranty', desc: 'Every device backed by our industry-best 2-year manufacturing warranty.' },
    { icon: Award, title: 'Pro Endorsed', desc: 'Trusted by 3× national esports champions and over 2 million gamers.' },
    { icon: Leaf, title: 'Carbon Neutral', desc: '100% solar manufacturing, carbon-offset shipping, and 1 tree per device sold.' },
];

const formatINR = (n) => '₹' + n.toLocaleString('en-IN');

export default function Home() {
    const containerRef = useRef(null);
    const { inventory, inventoryLoading } = useCart();

    const featured = useMemo(() => {
        const unique = Array.from(
            new Map(
                inventory.map((p) => [`${p.name}|${p.type}|${p.price}`, p])
            ).values()
        );
        const inStockFirst = unique.sort((a, b) => Number(b.stockCount) - Number(a.stockCount));
        return inStockFirst.slice(0, 4);
    }, [inventory]);

    useGSAP(() => {
        // Hero entrance
        gsap.from('.hero-line', {
            y: 80, opacity: 0, stagger: 0.1, duration: 0.9, ease: 'power4.out',
        });
        gsap.from('.hero-sub', {
            y: 20, opacity: 0, duration: 0.7, ease: 'power3.out', delay: 0.4,
        });
        gsap.from('.hero-cta', {
            y: 20, opacity: 0, stagger: 0.1, duration: 0.6, ease: 'power3.out', delay: 0.6,
        });

        // Featured cards
        gsap.from('.feat-card', {
            y: 50, opacity: 0, stagger: 0.1, duration: 0.7, ease: 'power3.out',
            scrollTrigger: { trigger: '.feat-grid', start: 'top 80%' },
        });

        // Feature tiles
        gsap.from('.feature-tile', {
            y: 30, opacity: 0, stagger: 0.1, duration: 0.6, ease: 'power3.out',
            scrollTrigger: { trigger: '.features-section', start: 'top 80%' },
        });
    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="bg-white text-gray-900 overflow-hidden">

            {/* ─── HERO ─── */}
            <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-20 max-w-7xl mx-auto pt-24">
                <div className="max-w-5xl">
                    <p className="hero-line text-blue-600 font-mono text-sm tracking-widest uppercase mb-6">
                        Precision · Performance · Purpose
                    </p>
                    <h1 className="hero-line text-[clamp(3rem,9vw,8rem)] font-black tracking-tighter leading-[0.9] mb-6 text-gray-900">
                        Engineered to<br />
                        <span className="text-[#0071e3]">dominate.</span>
                    </h1>
                    <p className="hero-sub text-xl text-gray-500 font-light max-w-2xl leading-relaxed mb-10">
                        Professional-grade peripherals and workstation gear, built by engineers who compete.
                        Every millisecond is engineered — nothing is left to chance.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Link
                            to="/catalog"
                            className="hero-cta group flex items-center gap-2 bg-[#0071e3] hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-full transition-colors shadow-lg shadow-blue-200 text-sm"
                        >
                            Shop All Products
                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            to="/brand-story"
                            className="hero-cta flex items-center gap-2 border border-gray-200 hover:border-gray-400 text-gray-600 hover:text-gray-900 font-semibold px-8 py-4 rounded-full transition-all text-sm"
                        >
                            Our Story
                        </Link>
                    </div>
                </div>

                {/* Ambient blob */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-100/60 rounded-full blur-[120px] pointer-events-none -z-10" />
            </section>

            {/* ─── FEATURED ─── */}
            <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
                <div className="flex items-end justify-between mb-10">
                    <div>
                        <p className="text-blue-600 font-mono text-xs tracking-widest uppercase mb-2">New Arrivals</p>
                        <h2 className="text-4xl font-black tracking-tight text-gray-900">Featured Gear.</h2>
                    </div>
                    <Link to="/catalog" className="hidden md:flex items-center gap-1 text-sm text-gray-400 hover:text-blue-600 transition-colors font-semibold">
                        View All <ArrowRight size={15} />
                    </Link>
                </div>

                <div className="feat-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                    {inventoryLoading && (
                        [1, 2, 3, 4].map((placeholder) => (
                            <div key={placeholder} className="feat-card bg-[#f5f5f7] rounded-2xl overflow-hidden border border-gray-100 animate-pulse">
                                <div className="h-48 bg-gray-200/60" />
                                <div className="p-5 space-y-3">
                                    <div className="h-3 bg-gray-200 rounded w-2/3" />
                                    <div className="h-5 bg-gray-300 rounded w-4/5" />
                                    <div className="h-4 bg-gray-200 rounded w-1/2" />
                                </div>
                            </div>
                        ))
                    )}

                    {!inventoryLoading && featured.length === 0 && (
                        <div className="col-span-full bg-white border border-gray-200 rounded-2xl p-10 text-center">
                            <p className="text-gray-900 font-bold text-lg mb-2">No featured products yet</p>
                            <p className="text-gray-500 mb-6">Head to the catalog to explore what’s available.</p>
                            <Link
                                to="/catalog"
                                className="inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold rounded-full bg-[#0071e3] text-white hover:bg-blue-700 transition-colors"
                            >
                                Shop Catalog <ArrowRight size={16} />
                            </Link>
                        </div>
                    )}

                    {!inventoryLoading && featured.map((p) => (
                        <Link
                            to={`/product/${p.id}`}
                            key={p.id}
                            className="feat-card group bg-[#f5f5f7] rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:-translate-y-1 duration-300 transition-transform"
                        >
                            <div className="h-48 overflow-hidden relative">
                                {p.tag && (
                                    <span className="absolute top-3 left-3 z-10 bg-white text-blue-600 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                                        {p.tag}
                                    </span>
                                )}
                                <img
                                    src={p.image}
                                    alt={p.name}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-5">
                                <p className="text-gray-400 text-[11px] font-mono tracking-wide uppercase mb-1">{p.category}</p>
                                <h3 className="font-black text-gray-900 mb-2 line-clamp-1">{p.name}</h3>
                                <p className="text-[#0071e3] font-bold">{formatINR(p.price)}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* ─── FEATURE TILES ─── */}
            <section className="features-section py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {FEATURES.map(({ icon: Icon, title, desc }) => (
                        <div key={title} className="feature-tile p-8 bg-[#f5f5f7] rounded-2xl hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-5">
                                <Icon size={22} className="text-blue-600" />
                            </div>
                            <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ─── CTA BANNER ─── */}
            <section className="py-24 px-6 md:px-12">
                <div className="max-w-7xl mx-auto bg-[#111111] rounded-3xl px-12 md:px-20 py-20 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,113,227,0.15)_0%,transparent_70%)] pointer-events-none" />
                    <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-4 relative">
                        Ready to level up?
                    </h2>
                    <p className="text-gray-400 text-lg mb-10 max-w-md mx-auto relative">
                        Explore 24+ products across 6 categories — mice, keyboards, audio, monitors, chairs, and accessories.
                    </p>
                    <Link
                        to="/catalog"
                        className="group inline-flex items-center gap-3 bg-[#0071e3] hover:bg-blue-500 text-white font-bold px-10 py-4 rounded-full transition-colors shadow-lg shadow-blue-900/30 relative"
                    >
                        Shop the Full Catalog
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </section>

        </div>
    );
}
