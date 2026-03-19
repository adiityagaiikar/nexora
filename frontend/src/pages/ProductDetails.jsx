import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Star, ArrowRight, ShoppingBag, Shield, Truck, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import { apiRequest, jsonRequestOptions } from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import SkeletonLoader from '../components/common/SkeletonLoader';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=80';

const formatINR = (value) => `₹${Number(value || 0).toLocaleString('en-IN')}`;

const formatDate = (value) => new Date(value).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
});

function StarRating({ value = 0, size = 16, muted = false, interactive = false, onChange }) {
    const rounded = Math.round(Number(value || 0));
    
    if (interactive) {
        return (
            <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        type="button"
                        onClick={() => onChange?.(star)}
                        className="p-1 hover:scale-110 transition-transform"
                        aria-label={`Rate ${star} star`}
                    >
                        <Star
                            size={size}
                            className={star <= rounded
                                ? 'fill-amber-400 text-amber-400'
                                : `${muted ? 'text-gray-300' : 'text-gray-200'} hover:text-amber-300`}
                        />
                    </button>
                ))}
            </div>
        );
    }
    
    return (
        <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((index) => (
                <Star
                    key={index}
                    size={size}
                    className={index <= rounded
                        ? 'fill-amber-400 text-amber-400'
                        : `${muted ? 'text-gray-300' : 'text-gray-200'}`}
                />
            ))}
        </div>
    );
}

const specsByType = {
    Mice: {
        Brand: 'NEXORA',
        Connectivity: '2.4GHz Wireless + USB-C',
        Form: 'Ergonomic / Performance',
        Compatibility: 'Windows, macOS',
        Warranty: '2 Years',
    },
    Keyboards: {
        Brand: 'NEXORA',
        Connectivity: 'Wired / Wireless',
        Form: 'Mechanical',
        Layout: 'Compact / TKL / Full',
        Warranty: '2 Years',
    },
    Audio: {
        Brand: 'NEXORA',
        Connectivity: 'Wired / Bluetooth / 2.4GHz',
        Driver: 'Premium Tuned',
        Compatibility: 'PC, Console, Mobile',
        Warranty: '2 Years',
    },
    Monitors: {
        Brand: 'NEXORA',
        Panel: 'IPS / VA (Model Dependent)',
        'Refresh Rate': 'Up to 165Hz',
        Ports: 'HDMI, DisplayPort, USB-C',
        Warranty: '3 Years',
    },
};

export default function ProductDetails() {
    const { id } = useParams();
    const { addItem, openCart } = useCart();
    const { user, token, isAuthenticated } = useAuth();

    const [product, setProduct] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [submittingReview, setSubmittingReview] = useState(false);

    useEffect(() => {
        // Ensure the page always opens at the top (prevents landing mid-reviews due to scroll restoration).
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

        let cancelled = false;

        const fetchData = async () => {
            setLoading(true);
            setError('');
            try {
                const [productData, reviewsData] = await Promise.all([
                    apiRequest(`/api/products/${id}`),
                    apiRequest(`/api/products/${id}/reviews`),
                ]);

                if (!cancelled) {
                    setProduct(productData?.product || null);
                    setReviews(Array.isArray(reviewsData?.reviews) ? reviewsData.reviews : []);
                }
            } catch (err) {
                if (!cancelled) {
                    setError(err.message || 'Unable to load product details right now.');
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        fetchData();

        return () => {
            cancelled = true;
        };
    }, [id]);

    const averageRating = useMemo(() => {
        if (!reviews.length) {
            return Number(product?.average_rating || 0);
        }

        const total = reviews.reduce((sum, review) => sum + Number(review.rating || 0), 0);
        return total / reviews.length;
    }, [product?.average_rating, reviews]);

    const mergedSpecs = useMemo(() => {
        const defaults = {
            Brand: 'NEXORA',
            Connectivity: 'Model Dependent',
            Form: product?.category || 'Premium Hardware',
            OS: 'Windows, macOS, Linux',
            Warranty: '2 Years',
        };

        return {
            ...defaults,
            ...(specsByType[product?.type] || {}),
        };
    }, [product?.category, product?.type]);

    const handleAddToCart = useCallback(() => {
        if (!product) {
            return;
        }

        addItem({
            id: product.id,
            name: product.name,
            type: product.type,
            category: product.category,
            price: Number(product.price_inr || 0),
            image: product.image_url || FALLBACK_IMAGE,
            tag: product.tag,
            specs: product.specs,
        });
        openCart();
    }, [addItem, openCart, product]);

    const handleSubmitReview = async (event) => {
        event.preventDefault();
        if (!isAuthenticated || !token) {
            toast.error('Please log in before posting a review.');
            return;
        }

        if (!comment.trim()) {
            toast.error('Please write a review comment.');
            return;
        }

        setSubmittingReview(true);
        try {
            const data = await apiRequest(
                `/api/products/${id}/reviews`,
                jsonRequestOptions('POST', { rating, comment: comment.trim() }, { includeAuth: true, token })
            );

            const incoming = data?.review;
            if (incoming) {
                setReviews((prev) => {
                    const withoutMine = prev.filter((review) => review.user_id !== incoming.user_id);
                    return [incoming, ...withoutMine];
                });
            }

            setComment('');
            setRating(5);
            toast.success('Review submitted successfully!');
        } catch (err) {
            toast.error(err.message || 'Failed to submit your review.');
        } finally {
            setSubmittingReview(false);
        }
    };

    if (loading) {
        return (
            <section className="min-h-screen bg-gray-50 pt-28 pb-24 px-6">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <SkeletonLoader type="product-detail" count={1} />
                </div>
            </section>
        );
    }

    if (error || !product) {
        return (
            <section className="min-h-screen bg-gray-50 pt-28 px-6 flex items-center">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center shadow-soft">
                        <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-4 text-gray-900">Unable to load product</h1>
                        <p className="text-base text-gray-600 mb-8">{error || 'This product is unavailable right now.'}</p>
                        <Link to="/catalog" className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-full transition-all duration-300 bg-primary text-white hover:bg-primary-hover hover:shadow-lg hover:-translate-y-0.5 active:scale-95">
                            Return to Catalog
                            <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="bg-gray-50 min-h-screen pt-28 pb-24 px-6">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-16">
                {/* Product Main Section */}
                <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12">
                    {/* Product Images */}
                    <div className="space-y-6">
                        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-soft">
                            <img
                                src={product.image_url || FALLBACK_IMAGE}
                                alt={product.name}
                                loading="lazy"
                                decoding="async"
                                onError={(event) => {
                                    event.currentTarget.src = FALLBACK_IMAGE;
                                }}
                                className="w-full h-[500px] object-contain rounded-xl"
                            />
                        </div>
                        
                        {/* Thumbnail Gallery */}
                        <div className="grid grid-cols-4 gap-3">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="bg-white border border-gray-200 rounded-2xl p-2 cursor-pointer hover:shadow-md transition-shadow">
                                    <div className="skeleton aspect-square rounded-lg" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Product Info & Buy Box */}
                    <div className="space-y-8">
                        {/* Product Details */}
                        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-soft space-y-6">
                            {product.tag && (
                                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                                    {product.tag}
                                </span>
                            )}
                            
                            <div className="space-y-3">
                                <p className="text-xs font-mono tracking-widest uppercase text-gray-400">{product.type}</p>
                                <h1 className="text-4xl md:text-5xl font-black tracking-tight text-gray-900">{product.name}</h1>
                            </div>

                            <div className="flex items-center gap-4">
                                <StarRating value={averageRating} />
                                <p className="text-sm text-gray-500">
                                    {averageRating.toFixed(1)} ({reviews.length || Number(product.review_count || 0)} reviews)
                                </p>
                            </div>

                            <div className="space-y-2">
                                <p className="text-3xl font-black text-gray-900">{formatINR(product.price_inr)}</p>
                                <p className="text-base text-gray-600">{product.specs || product.category}</p>
                            </div>

                            <div className="flex items-center gap-2">
                                <CheckCircle2 size={20} className="text-green-500" />
                                <span className={`text-sm font-medium ${Number(product.stock_count) > 0 ? 'text-green-700' : 'text-red-600'}`}>
                                    {Number(product.stock_count) > 0 ? 'In Stock & Ready to Ship' : 'Out of Stock'}
                                </span>
                            </div>
                        </div>

                        {/* Buy Box - Sticky */}
                        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-soft lg:sticky lg:top-24 space-y-6">
                            {/* Trust Badges */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 text-sm text-gray-600">
                                    <Shield size={18} className="text-primary" />
                                    <span>Secure checkout</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-gray-600">
                                    <Truck size={18} className="text-primary" />
                                    <span>Free shipping on orders over ₹10,000</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-gray-600">
                                    <RefreshCw size={18} className="text-primary" />
                                    <span>30-day return policy</span>
                                </div>
                            </div>

                            <button
                                onClick={handleAddToCart}
                                disabled={Number(product.stock_count) <= 0}
                                className={`inline-flex items-center justify-center gap-2 w-full text-base py-4 font-semibold rounded-full transition-all duration-300 bg-[#0071e3] text-white hover:bg-[#0051b3] hover:shadow-lg hover:-translate-y-0.5 active:scale-95 shadow-lg ${Number(product.stock_count) <= 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                <ShoppingBag size={18} />
                                {Number(product.stock_count) > 0 ? 'Add to Cart' : 'Out of Stock'}
                            </button>

                            <p className="text-xs text-gray-500 text-center">
                                Same-day dispatch on eligible orders placed before 2 PM
                            </p>
                        </div>
                    </div>
                </div>

                {/* Technical Details */}
                <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-soft">
                    <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-8 text-gray-900">Technical Details</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-gray-100 rounded-2xl overflow-hidden">
                        {Object.entries(mergedSpecs).map(([label, value]) => (
                            <div key={label} className="grid grid-cols-2 border-b border-gray-100 last:border-b-0 even:bg-gray-50">
                                <div className="px-6 py-4 text-sm font-semibold text-gray-700 border-r border-gray-100">{label}</div>
                                <div className="px-6 py-4 text-sm text-gray-600">{String(value)}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Customer Reviews */}
                <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-soft">
                    <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-8 text-gray-900">Customer Reviews</h2>

                    {isAuthenticated ? (
                        <form onSubmit={handleSubmitReview} className="mb-8 bg-gray-50 border border-gray-200 rounded-2xl p-6 space-y-6">
                            <div>
                                <p className="text-lg md:text-xl font-semibold mb-3">Write a Review</p>
                                <StarRating 
                                    value={rating} 
                                    size={24} 
                                    interactive 
                                    onChange={setRating}
                                />
                            </div>

                            <div>
                                <textarea
                                    value={comment}
                                    onChange={(event) => setComment(event.target.value)}
                                    rows={4}
                                    placeholder="Share your experience with this product..."
                                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={submittingReview}
                                className={`inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-full transition-all duration-300 bg-primary text-white hover:bg-primary-hover hover:shadow-lg hover:-translate-y-0.5 active:scale-95 ${submittingReview ? 'opacity-50 cursor-wait' : ''}`}
                            >
                                {submittingReview ? 'Submitting...' : 'Submit Review'}
                            </button>
                        </form>
                    ) : (
                        <div className="mb-8 bg-gray-50 border border-gray-200 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <p className="text-base text-gray-600">Sign in to share your rating and review for this product.</p>
                            <Link to="/login" className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-full transition-all duration-300 bg-primary text-white hover:bg-primary-hover hover:shadow-lg hover:-translate-y-0.5 active:scale-95">Log in to review</Link>
                        </div>
                    )}

                    <div className="space-y-6">
                        {reviews.length === 0 ? (
                            <div className="text-center py-12">
                                <p className="text-base text-gray-500">No reviews yet. Be the first to review this product.</p>
                            </div>
                        ) : (
                            reviews.map((review) => (
                                <article key={review.id} className="bg-gray-50 border border-gray-200 rounded-2xl p-6">
                                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                                        <p className="font-semibold text-gray-900">{review.user_name || user?.name || 'Verified User'}</p>
                                        <p className="text-sm text-gray-500">{formatDate(review.created_at)}</p>
                                    </div>
                                    <div className="mb-3">
                                        <StarRating value={review.rating} size={16} muted />
                                    </div>
                                    <p className="text-base text-gray-700 leading-relaxed">{review.comment}</p>
                                </article>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
