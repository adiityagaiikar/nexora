// src/pages/BrandStory.jsx
// Author: Aditya Gaikar | Project: NEXORA
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
    {
        year: '2019',
        headline: 'Born from Frustration.',
        body: 'Our founder, a semi-pro FPS player, lost a tournament final due to a double-click glitch in a leading peripheral. That night, in a Pune hostel room, NEXORA was born.',
        image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop',
        accent: 'text-blue-600',
    },
    {
        year: '2021',
        headline: 'First Prototype.',
        body: 'Two years of reverse-engineering competitors\' sensors and 47 failed PCB revisions — the LYNX V1 sensor achieved zero negative acceleration. Latency at 0.18ms.',
        image: 'https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?q=80&w=1200&auto=format&fit=crop',
        accent: 'text-blue-600',
    },
    {
        year: '2022',
        headline: 'IIT Madras Engineering Partnership.',
        body: 'We partnered with IIT Madras\'s precision manufacturing lab to co-develop an aluminum CNC milling process that reduced chassis weight by 23% without sacrificing structural rigidity.',
        image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop',
        accent: 'text-blue-600',
    },
    {
        year: '2024',
        headline: 'Trusted by Champions.',
        body: 'Team NEXORA peripherals have been used to win 3 national CS2 championships, 2 VALORANT Grand Prix events, and the inaugural India Esports League.',
        image: 'https://images.unsplash.com/photo-1542732351-fa4b9b61e704?q=80&w=1200&auto=format&fit=crop',
        accent: 'text-blue-600',
    },
];

export default function BrandStory() {
    const containerRef = useRef(null);

    useGSAP(() => {
        // Hero headline animate in
        gsap.from('.hero-char', {
            y: 120,
            opacity: 0,
            stagger: 0.04,
            duration: 0.9,
            ease: 'power4.out',
        });

        // Each chapter: image parallax + text slide
        CHAPTERS.forEach((_, i) => {
            gsap.from(`.chapter-text-${i}`, {
                x: -60,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: `.chapter-${i}`,
                    start: 'top 70%',
                },
            });
            gsap.from(`.chapter-img-${i}`, {
                scale: 1.1,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: `.chapter-${i}`,
                    start: 'top 75%',
                },
            });
        });

        // Stats counter
        gsap.from('.stat-item', {
            y: 40,
            opacity: 0,
            stagger: 0.15,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.stats-section',
                start: 'top 75%',
            },
        });
    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="bg-white text-gray-900 pt-20 overflow-hidden">

            {/* ─── HERO ─── */}
            <section className="min-h-[80vh] flex flex-col justify-center px-6 md:px-20 max-w-7xl mx-auto py-24">
                <p className="text-blue-600 font-mono text-sm tracking-widest uppercase mb-6 hero-char">
                    The NEXORA Story
                </p>
                <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-none mb-8">
                    {['Precision', ' is our', ' obsession.'].map((word, i) => (
                        <span key={i} className="inline-block overflow-hidden">
                            <span className={`hero-char inline-block ${i === 2 ? 'text-blue-600' : ''}`}>{word}</span>
                        </span>
                    ))}
                </h1>
                <p className="text-xl text-gray-500 max-w-2xl font-light leading-relaxed">
                    NEXORA was built by engineers who compete — and refuse to lose because of their gear.
                    Every product is a statement: technology exists to elevate human potential.
                </p>
            </section>

            {/* ─── CHAPTER SCROLLYTELLING ─── */}
            {CHAPTERS.map((ch, i) => (
                <section
                    key={i}
                    className={`chapter-${i} py-20 px-6 md:px-20 max-w-7xl mx-auto flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-16`}
                >
                    <div className={`chapter-text-${i} flex-1`}>
                        <p className="text-blue-600 font-mono text-sm tracking-widest mb-4">{ch.year}</p>
                        <h2 className="text-5xl font-black tracking-tight mb-6 text-gray-900">{ch.headline}</h2>
                        <p className="text-gray-500 text-lg leading-relaxed font-light max-w-lg">{ch.body}</p>
                    </div>
                    <div className={`chapter-img-${i} flex-1`}>
                        <div className="rounded-3xl overflow-hidden shadow-2xl aspect-video">
                            <img src={ch.image} alt={ch.headline} className="w-full h-full object-cover" />
                        </div>
                    </div>
                </section>
            ))}

            {/* ─── STATS ─── */}
            <section className="stats-section bg-[#111111] py-24 px-6">
                <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {[
                        { val: '47', label: 'Patents Filed' },
                        { val: '2M+', label: 'Devices Sold' },
                        { val: '0.18ms', label: 'Min Latency' },
                        { val: '5★', label: 'Avg Rating' },
                    ].map(({ val, label }) => (
                        <div key={label} className="stat-item">
                            <p className="text-5xl font-black text-white mb-2">{val}</p>
                            <p className="text-gray-400 text-sm font-mono tracking-widest uppercase">{label}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ─── MANIFESTO ─── */}
            <section className="py-32 px-6 md:px-20 max-w-4xl mx-auto text-center">
                <h2 className="text-6xl font-black tracking-tighter mb-8 text-gray-900 leading-tight">
                    We build for the <span className="text-blue-600">1%</span> who refuses to compromise.
                </h2>
                <p className="text-gray-500 text-xl font-light leading-relaxed">
                    Tournament-grade hardware. Consumer-accessible pricing. NEXORA is proof that performance
                    doesn't have to carry an elitist price tag — it just needs the right engineers.
                </p>
            </section>

        </div>
    );
}
