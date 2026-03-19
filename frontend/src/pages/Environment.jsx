// src/pages/Environment.jsx
// Author: Aditya Gaikar | Project: NEXORA
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Leaf, Recycle, Zap, TreePine, Globe, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const COMMITMENTS = [
    {
        icon: Leaf,
        title: 'Carbon-Neutral Shipping',
        body: 'Every shipment dispatched from NEXORA is offset through verified tree-planting programs in the Aravalli range. We partner with GreenX India to neutralize 110% of our logistics carbon footprint.',
        stat: '110%',
        statLabel: 'Carbon Offset',
        color: 'green',
    },
    {
        icon: Recycle,
        title: 'Recycled Aluminum Chassis',
        body: 'All NEXORA aluminum top-shells are manufactured from 75% post-consumer recycled aluminum sourced from certified smelters in Rajasthan. Our CNC waste is collected and remelted on-site.',
        stat: '75%',
        statLabel: 'Recycled Aluminum',
        color: 'green',
    },
    {
        icon: Zap,
        title: '100% Renewable Manufacturing',
        body: 'Since 2023, our Pune assembly facility has run entirely on solar energy — a 400kW rooftop installation that generates 180% of our production needs, with excess sold back to the Maharashtra grid.',
        stat: '400kW',
        statLabel: 'Solar Capacity',
        color: 'green',
    },
    {
        icon: TreePine,
        title: 'One Device, One Tree',
        body: 'For every NEXORA device sold, we plant one tree in collaboration with the Social Forestry Division, Maharastra. To date, 2.1 million saplings have been seeded across degraded forest land.',
        stat: '2.1M',
        statLabel: 'Trees Planted',
        color: 'green',
    },
];

const METRICS = [
    { icon: Globe, value: '0', unit: 'g', label: 'Net CO₂ per shipment' },
    { icon: Recycle, value: '93', unit: '%', label: 'Packaging is recycled' },
    { icon: TreePine, value: '2.1M', unit: '', label: 'Trees planted since 2021' },
    { icon: Award, value: 'A+', unit: '', label: 'GreenTech India Rating 2025' },
];

export default function Environment() {
    const containerRef = useRef(null);

    useGSAP(() => {
        gsap.from('.env-hero > *', {
            y: 50, opacity: 0, stagger: 0.15, duration: 0.9, ease: 'power3.out'
        });

        COMMITMENTS.forEach((_, i) => {
            gsap.from(`.commit-${i}`, {
                y: 50, opacity: 0, duration: 0.7, ease: 'power3.out',
                scrollTrigger: {
                    trigger: `.commit-${i}`,
                    start: 'top 80%',
                }
            });
        });

        gsap.from('.metric-card', {
            scale: 0.85, opacity: 0, stagger: 0.1, duration: 0.6, ease: 'back.out(1.4)',
            scrollTrigger: { trigger: '.metrics-row', start: 'top 80%' },
        });

        gsap.from('.progress-bar', {
            width: 0, duration: 1.2, ease: 'power3.out',
            scrollTrigger: { trigger: '.progress-section', start: 'top 75%' },
        });
    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="bg-white text-gray-900 pt-20 overflow-hidden">

            {/* ─── HERO ─── */}
            <section className="env-hero min-h-[70vh] flex flex-col justify-center items-center text-center px-6 bg-linear-to-b from-green-50 to-white py-24">
                <span className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-xs font-bold px-4 py-2 rounded-full mb-6">
                    <Leaf size={14} /> 2030 Net-Zero Commitment
                </span>
                <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-none mb-6 text-gray-900">
                    Built for the<br />
                    <span className="text-green-600">planet.</span>
                </h1>
                <p className="max-w-2xl text-gray-500 text-xl font-light leading-relaxed">
                    Performance and responsibility aren't a trade-off. Every NEXORA product is engineered
                    to minimize environmental impact without compromising a single millisecond.
                </p>
            </section>

            {/* ─── METRICS ─── */}
            <section className="metrics-row py-20 px-6 max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
                {METRICS.map(({ icon: Icon, value, unit, label }) => (
                    <div key={label} className="metric-card bg-green-50 border border-green-100 rounded-2xl p-6 text-center">
                        <Icon size={24} className="text-green-600 mx-auto mb-3" />
                        <p className="text-4xl font-black text-gray-900">
                            {value}<span className="text-2xl text-green-600">{unit}</span>
                        </p>
                        <p className="text-gray-500 text-xs font-mono tracking-wide mt-1">{label}</p>
                    </div>
                ))}
            </section>

            {/* ─── 2030 PROGRESS ─── */}
            <section className="progress-section py-20 px-6 bg-[#f5f5f7]">
                <div className="max-w-4xl mx-auto">
                    <p className="text-green-600 font-mono text-xs tracking-widest mb-3 uppercase text-center">Progress to 2030 Net-Zero</p>
                    <h2 className="text-4xl font-black text-gray-900 text-center mb-12">Our Roadmap.</h2>
                    <div className="space-y-6">
                        {[
                            { label: 'Supply Chain Emissions Reduced', value: 72, color: 'bg-green-500' },
                            { label: 'Packaging Made Plastic-Free', value: 93, color: 'bg-green-400' },
                            { label: 'Renewable Energy in Facilities', value: 100, color: 'bg-green-600' },
                            { label: 'Product Repairability Index', value: 81, color: 'bg-green-500' },
                        ].map(({ label, value, color }) => (
                            <div key={label}>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="font-medium text-gray-700">{label}</span>
                                    <span className="font-bold text-green-600">{value}%</span>
                                </div>
                                <div className="h-2.5 bg-gray-200 rounded-full overflow-hidden">
                                    <div
                                        className={`progress-bar h-full ${color} rounded-full`}
                                        style={{ width: `${value}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── COMMITMENTS ─── */}
            <section className="py-24 px-6 max-w-6xl mx-auto">
                <h2 className="text-4xl font-black text-gray-900 text-center mb-16">Our Commitments.</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {COMMITMENTS.map(({ icon: Icon, title, body, stat, statLabel }, i) => (
                        <div
                            key={title}
                            className={`commit-${i} bg-linear-to-br from-green-50 to-white border border-green-100 rounded-3xl p-8 hover:shadow-xl transition-shadow`}
                        >
                            <div className="flex items-start gap-4 mb-4">
                                <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center shrink-0">
                                    <Icon size={24} className="text-green-600" />
                                </div>
                                <div>
                                    <p className="text-3xl font-black text-green-600">{stat}</p>
                                    <p className="text-xs text-gray-400 font-mono tracking-wide">{statLabel}</p>
                                </div>
                            </div>
                            <h3 className="text-xl font-black text-gray-900 mb-3">{title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">{body}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ─── FOOTER CTA ─── */}
            <section className="bg-[#111111] py-24 px-6 text-center">
                <Leaf size={40} className="text-green-500 mx-auto mb-6" />
                <h2 className="text-5xl font-black text-white mb-4 tracking-tight">
                    Every purchase plants a tree.
                </h2>
                <p className="text-gray-400 max-w-md mx-auto mb-8">
                    Shop NEXORA and contribute directly to India's reforestation mission — at no extra cost to you.
                </p>
                <a
                    href="/catalog"
                    className="inline-block bg-green-500 hover:bg-green-400 text-white font-bold px-10 py-4 rounded-full transition-colors text-lg"
                >
                    Shop Sustainably →
                </a>
            </section>

        </div>
    );
}
