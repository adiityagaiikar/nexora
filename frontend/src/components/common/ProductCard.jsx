import { memo, useCallback } from 'react';
import { ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const formatINR = (amount) => `₹${Number(amount || 0).toLocaleString('en-IN')}`;
const FALLBACK_IMAGE =
    'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=80';

function ProductCard({ product, onAdd }) {
    const navigate = useNavigate();

    const handleNavigate = useCallback(() => {
        navigate(`/product/${product.id}`);
    }, [navigate, product.id]);

    return (
        <article
            onClick={handleNavigate}
            onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    handleNavigate();
                }
            }}
            role="button"
            tabIndex={0}
            className="bg-white border border-gray-200 rounded-2xl overflow-hidden duration-300 hover:border-gray-300 hover:shadow-xl hover:-translate-y-1 group cursor-pointer transition-transform"
        >
            <div className="relative h-52 bg-gray-50 overflow-hidden rounded-t-2xl">
                {product.tag && (
                    <span className="absolute top-3 left-3 z-10 bg-primary/10 text-primary text-[11px] font-semibold px-3 py-1 rounded-full border border-primary/20 backdrop-blur-sm">
                        {product.tag}
                    </span>
                )}
                <img
                    src={product.image || FALLBACK_IMAGE}
                    alt={product.name}
                    loading="lazy"
                    decoding="async"
                    onError={(event) => {
                        event.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            <div className="p-5 flex flex-col flex-1">
                <p className="text-xs font-mono tracking-widest uppercase text-gray-400 mb-2">
                    {product.category || product.type || 'Gear'}
                </p>
                <h3 className="text-lg md:text-xl font-semibold text-gray-900 leading-tight mb-2 line-clamp-2">
                    {product.name}
                </h3>
                <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                    {product.specs || 'Premium quality tech gear'}
                </p>

                <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-lg font-bold text-gray-900">{formatINR(product.price)}</span>
                    <button
                        onClick={(event) => {
                            event.stopPropagation();
                            onAdd(product);
                        }}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold rounded-full bg-[#0071e3] text-white hover:bg-[#0051b3] hover:shadow-lg hover:-translate-y-0.5 active:scale-95 shadow-md transition-transform"
                    >
                        <ShoppingBag size={14} />
                        Add
                    </button>
                </div>
            </div>
        </article>
    );
}

export default memo(ProductCard);
