// src/pages/Compare.jsx
// Author: Aditya Gaikar | Project: NEXORA
import { useCallback, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { CheckCircle2, MinusCircle, Plus, X, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import useDebounce from '../hooks/useDebounce';

gsap.registerPlugin(ScrollTrigger);
const formatINR = (amount) => `₹${Number(amount || 0).toLocaleString('en-IN')}`;

const coreSpecRows = (products) => {
    const rows = [
        { label: 'Category', get: (p) => p.category || p.type || 'Gear' },
        { label: 'Price', get: (p) => formatINR(p.price) },
        { label: 'In Stock', get: (p) => Number(p.stockCount) > 0 },
        { label: 'Tag', get: (p) => p.tag || '—' },
        { label: 'Specs', get: (p) => p.specs || '—' },
    ];

    // Only keep rows with at least one non-empty value.
    return rows.filter((row) => products.some((p) => {
        const v = row.get(p);
        return typeof v === 'boolean' ? true : String(v || '').trim() !== '';
    }));
};

export default function Compare() {
    const containerRef = useRef(null);
    const navigate = useNavigate();
    const { inventory, inventoryLoading, addItem, openCart } = useCart();
    const [query, setQuery] = useState('');
    const debouncedQuery = useDebounce(query, 250);
    const [selectedIds, setSelectedIds] = useState([]);

    const selected = useMemo(() => {
        const byId = new Map(inventory.map((p) => [String(p.id), p]));
        return selectedIds.map((id) => byId.get(String(id))).filter(Boolean);
    }, [inventory, selectedIds]);

    const available = useMemo(() => {
        const q = debouncedQuery.trim().toLowerCase();
        const selectedSet = new Set(selectedIds.map((id) => String(id)));
        return inventory
            .filter((p) => !selectedSet.has(String(p.id)))
            .filter((p) => {
                if (!q) return true;
                const hay = [p.name, p.type, p.category, p.tag, p.specs].filter(Boolean).join(' ').toLowerCase();
                return hay.includes(q);
            })
            .slice(0, 10);
    }, [debouncedQuery, inventory, selectedIds]);

    const specRows = useMemo(() => coreSpecRows(selected), [selected]);

    const addToCompare = useCallback((productId) => {
        setSelectedIds((prev) => {
            const next = prev.includes(productId) ? prev : [...prev, productId];
            return next.slice(0, 3);
        });
    }, []);

    const removeFromCompare = useCallback((productId) => {
        setSelectedIds((prev) => prev.filter((id) => String(id) !== String(productId)));
    }, []);

    const handleOpenProduct = useCallback((productId) => {
        navigate(`/product/${productId}`);
    }, [navigate]);

    const handleQuickAddToCart = useCallback((product) => {
        addItem(product);
        openCart();
    }, [addItem, openCart]);

    useGSAP(() => {
        gsap.from('.compare-header', {
            y: 40, opacity: 0, duration: 0.8, ease: 'power3.out',
        });
        gsap.from('.product-col', {
            y: 60, opacity: 0, stagger: 0.12, duration: 0.7, ease: 'power3.out',
            scrollTrigger: { trigger: '.product-row', start: 'top 80%' },
        });
        gsap.utils.toArray('.spec-row').forEach((row, i) => {
            gsap.from(row, {
                x: -30, opacity: 0, duration: 0.5, ease: 'power2.out',
                scrollTrigger: { trigger: row, start: 'top 85%' },
                delay: i * 0.03,
            });
        });
    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="bg-white min-h-screen pt-20">
            <div className="max-w-6xl mx-auto px-6 py-16">

                {/* Header */}
                <div className="compare-header text-center mb-16">
                    <p className="text-blue-600 font-mono text-xs tracking-widest uppercase mb-3">NEXORA</p>
                    <h1 className="text-6xl font-black tracking-tight text-gray-900 mb-4">Compare.</h1>
                    <p className="text-gray-500 text-lg font-light max-w-lg mx-auto">
                        Pick up to three products and compare them side-by-side.
                    </p>
                </div>

                {/* Picker */}
                <div className="mb-10 bg-[#f5f5f7] border border-gray-100 rounded-2xl p-6">
                    <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
                        <div>
                            <p className="text-xs font-mono tracking-widest uppercase text-gray-400 mb-1">Add products</p>
                            <p className="text-lg font-bold text-gray-900">Search and add up to 3 items to compare.</p>
                        </div>
                        <Link to="/catalog" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800">
                            Browse catalog <ArrowRight size={16} />
                        </Link>
                    </div>

                    <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                        <div>
                            <input
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Search products to compare..."
                                className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                                inputMode="search"
                                aria-label="Search products to compare"
                            />
                            <div className="mt-3 space-y-2">
                                {inventoryLoading && (
                                    <div className="text-sm text-gray-500">Loading products…</div>
                                )}
                                {!inventoryLoading && available.length === 0 && (
                                    <div className="text-sm text-gray-500">No matches found.</div>
                                )}
                                {!inventoryLoading && available.map((p) => (
                                    <button
                                        type="button"
                                        key={p.id}
                                        onClick={() => addToCompare(p.id)}
                                        className="w-full flex items-center gap-3 bg-white border border-gray-200 rounded-xl px-4 py-3 text-left hover:border-gray-300 hover:shadow-sm transition-colors"
                                    >
                                        <div className="w-10 h-10 rounded-lg bg-gray-50 overflow-hidden border border-gray-100 shrink-0">
                                            <img src={p.image} alt={p.name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-sm font-semibold text-gray-900 truncate">{p.name}</p>
                                            <p className="text-xs text-gray-500 truncate">{p.category}</p>
                                        </div>
                                        <span className="inline-flex items-center gap-2 text-xs font-semibold text-blue-600">
                                            <Plus size={14} /> Add
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {[0, 1, 2].map((slot) => {
                                const p = selected[slot];
                                return (
                                    <div key={slot} className="bg-white border border-gray-200 rounded-2xl p-4">
                                        {!p ? (
                                            <div className="h-full flex flex-col items-center justify-center text-center gap-2 py-6">
                                                <div className="w-10 h-10 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400">
                                                    <Plus size={18} />
                                                </div>
                                                <p className="text-xs text-gray-500">Empty slot</p>
                                            </div>
                                        ) : (
                                            <>
                                                <div className="flex items-start justify-between gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleOpenProduct(p.id)}
                                                        className="text-left flex-1 min-w-0"
                                                    >
                                                        <p className="text-xs font-mono tracking-widest uppercase text-gray-400 mb-1 truncate">{p.category}</p>
                                                        <p className="text-sm font-black text-gray-900 truncate hover:text-blue-600 transition-colors">{p.name}</p>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => removeFromCompare(p.id)}
                                                        className="p-2 rounded-full hover:bg-gray-50 text-gray-400 hover:text-gray-900 transition-colors"
                                                        aria-label="Remove from compare"
                                                    >
                                                        <X size={16} />
                                                    </button>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => handleOpenProduct(p.id)}
                                                    className="mt-3 w-full h-24 rounded-xl bg-gray-50 border border-gray-100 overflow-hidden"
                                                >
                                                    <img src={p.image} alt={p.name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                                                </button>
                                                <div className="mt-3 flex items-center justify-between gap-2">
                                                    <p className="text-sm font-bold text-blue-600">{formatINR(p.price)}</p>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleQuickAddToCart(p)}
                                                        className="px-3 py-2 text-xs font-semibold rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                                                    >
                                                        Add to cart
                                                    </button>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Spec Rows */}
                <div className="border border-gray-200 rounded-2xl overflow-hidden mt-4">
                    {selected.length === 0 ? (
                        <div className="p-10 text-center text-gray-500 bg-white">
                            Add products above to start comparing.
                        </div>
                    ) : specRows.map(({ label, get }, i) => (
                        <div
                            key={label}
                            className={`spec-row grid grid-cols-4 gap-4 px-4 py-4 items-center ${i % 2 === 0 ? 'bg-white' : 'bg-[#f5f5f7]'}`}
                        >
                            <p className="text-sm font-semibold text-gray-500">{label}</p>
                            {[0, 1, 2].map((slot) => {
                                const p = selected[slot];
                                const v = p ? get(p) : '—';
                                return (
                                    <div key={slot} className="text-center">
                                        {typeof v === 'boolean'
                                            ? v
                                                ? <CheckCircle2 size={20} className="text-blue-600 mx-auto" />
                                                : <MinusCircle size={20} className="text-gray-300 mx-auto" />
                                            : <span className={`text-sm font-medium ${slot === 0 ? 'text-blue-600 font-bold' : 'text-gray-700'}`}>{v}</span>
                                        }
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}
