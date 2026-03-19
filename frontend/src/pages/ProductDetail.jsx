// src/pages/ProductDetail.jsx
// Author: Aditya Gaikar | Project: NEXORA
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ShoppingCart, ChevronRight, Zap, Target, Activity } from 'lucide-react';
import { useCart } from '../context/CartContext';

gsap.registerPlugin(ScrollTrigger);

const PRODUCT = {
    id: 1,
    name: 'PRO LYNX V2',
    category: 'Wireless Esports Mouse',
    price: 12999,
    image: 'https://images.unsplash.com/photo-1615663245857-ac93100316e6?q=80&w=800&auto=format&fit=crop',
};

export default function ProductDetail() {
    const containerRef = useRef(null);
    const { addItem, openCart } = useCart();

    useGSAP(() => {
        const specs = gsap.utils.toArray('.spec-block');
        specs.forEach((spec) => {
            gsap.fromTo(spec,
                { opacity: 0, y: 40 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: spec,
                        start: 'top 80%',
                        end: 'top 50%',
                        scrub: 1,
                    }
                }
            );
        });
    }, { scope: containerRef });

    const handleBuy = () => {
        addItem(PRODUCT);
        openCart();
    };

    return (
        <div ref={containerRef} className="bg-white min-h-screen text-gray-900 pt-20">

            {/* Product Sticky Nav */}
            <nav className="sticky top-[68px] z-40 bg-white/80 backdrop-blur-xl border-b border-gray-200 px-6 py-3 shadow-sm">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Link to="/catalog" className="hover:text-blue-600 transition-colors">Catalog</Link>
                        <ChevronRight size={14} />
                        <span className="text-gray-900 font-medium">PRO LYNX V2</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-lg font-bold text-gray-900">₹12,999</span>
                        <button
                            onClick={handleBuy}
                            className="bg-[#0071e3] hover:bg-blue-700 text-white px-6 py-2 rounded-full font-semibold text-sm transition-colors flex items-center gap-2"
                        >
                            <ShoppingCart size={16} /> Add to Bag
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero + Scrollytelling */}
            <div className="flex flex-col lg:flex-row max-w-7xl mx-auto">

                {/* Sticky Image */}
                <div className="lg:w-1/2 lg:h-[calc(100vh-132px)] lg:sticky top-[132px] p-8 flex items-center justify-center bg-[#f5f5f7]">
                    <div className="relative w-full aspect-square rounded-3xl bg-white flex items-center justify-center p-12 overflow-hidden shadow-xl border border-gray-100">
                        <div className="absolute inset-0 bg-linear-to-tr from-blue-50 to-white pointer-events-none" />
                        <img
                            src={PRODUCT.image}
                            alt={PRODUCT.name}
                            className="w-full h-full object-contain relative z-10 hover:scale-105 transition-transform duration-700 drop-shadow-2xl"
                        />
                    </div>
                </div>

                {/* Scrolling Specs */}
                <div className="lg:w-1/2 px-8 py-20 lg:py-[15vh] space-y-[25vh]">

                    <div className="spec-block">
                        <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
                            <Zap className="text-blue-600" size={24} />
                        </div>
                        <h2 className="text-5xl font-black mb-4 tracking-tight text-gray-900 leading-tight">Optical Magnetic Switches.</h2>
                        <p className="text-xl text-gray-500 font-light leading-relaxed">
                            Experience absolute speed. Our custom-engineered switches use light to register clicks, delivering a 0.2ms response time with zero debounce delay. Rated for 100 million clicks.
                        </p>
                    </div>

                    <div className="spec-block">
                        <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
                            <Target className="text-blue-600" size={24} />
                        </div>
                        <h2 className="text-5xl font-black mb-4 tracking-tight text-gray-900 leading-tight">Focus Pro 30K Sensor.</h2>
                        <p className="text-xl text-gray-500 font-light leading-relaxed">
                            Flawless tracking on any surface, including glass. With intelligent lift-off distance customization, your crosshair stays exactly where you leave it.
                        </p>
                    </div>

                    <div className="spec-block pb-[20vh]">
                        <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
                            <Activity className="text-blue-600" size={24} />
                        </div>
                        <h2 className="text-5xl font-black mb-4 tracking-tight text-gray-900 leading-tight">Hyper-Polling Wireless.</h2>
                        <p className="text-xl text-gray-500 font-light leading-relaxed">
                            Upgrades standard 1000Hz polling to a blistering 4000Hz. Transmits data 4× faster, eliminating micro-stutters for the smoothest competitive experience possible.
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
}