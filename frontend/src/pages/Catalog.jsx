import { useCallback, useMemo, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/common/ProductCard';
import useDebounce from '../hooks/useDebounce';

const getProductCategory = (product) => product.type || product.category || 'Other';

export default function Catalog() {
    const { addItem, openCart, inventory, inventoryLoading, inventoryError } = useCart();
    const [activeFilter, setActiveFilter] = useState('All');
    const [searchInput, setSearchInput] = useState('');
    const debouncedSearch = useDebounce(searchInput, 300);

    const categories = useMemo(() => {
        const dynamicCategories = Array.from(new Set(inventory.map(getProductCategory)));
        return ['All', ...dynamicCategories];
    }, [inventory]);

    const filtered = useMemo(() => {
        const search = debouncedSearch.trim().toLowerCase();

        return inventory.filter((product) => {
            const matchesCategory =
                activeFilter === 'All' || getProductCategory(product) === activeFilter;

            if (!matchesCategory) {
                return false;
            }

            if (!search) {
                return true;
            }

            const haystack = [
                product.name,
                product.tag,
                product.category,
                product.type,
                product.specs,
            ]
                .filter(Boolean)
                .join(' ')
                .toLowerCase();

            return haystack.includes(search);
        });
    }, [activeFilter, debouncedSearch, inventory]);

    const handleAdd = useCallback(
        (product) => {
            addItem(product);
            openCart();
        },
        [addItem, openCart]
    );

    return (
        <div className="bg-[#f5f5f7] min-h-screen">
            <section className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
                <div className="mb-12">
                    <p className="text-blue-600 text-xs font-semibold tracking-widest uppercase mb-2">NEXORA STORE</p>
                    <h1 className="text-5xl font-black tracking-tight text-gray-900 mb-3">Complete Your Setup.</h1>
                    <p className="text-gray-500 text-lg font-light">
                        Live catalog connected to your PostgreSQL inventory.
                    </p>
                </div>

                <div className="mb-5">
                    <div className="bg-white rounded-2xl border border-gray-200 px-5 py-4 shadow-sm">
                        <label className="block text-xs font-semibold tracking-widest uppercase text-gray-400 mb-2">
                            Search
                        </label>
                        <input
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                            placeholder="Search products by name, tag, type, or specs..."
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                            inputMode="search"
                            autoComplete="off"
                            aria-label="Search products"
                        />
                        {searchInput.trim().length > 0 && (
                            <div className="mt-2 flex items-center justify-between">
                                <p className="text-xs text-gray-400">
                                    Showing results for <span className="font-mono">"{debouncedSearch.trim()}"</span>
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setSearchInput('')}
                                    className="text-xs font-semibold text-primary hover:opacity-80 transition-opacity"
                                >
                                    Clear
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 mb-8 bg-white rounded-2xl border border-gray-200 px-5 py-4 shadow-sm">
                    <SlidersHorizontal size={16} className="text-gray-400 mr-1" />
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveFilter(category)}
                            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${activeFilter === category
                                ? 'bg-[#0071e3] text-white shadow-sm'
                                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                    <span className="ml-auto text-xs text-gray-400 font-mono">
                        {filtered.length} product{filtered.length !== 1 ? 's' : ''}
                    </span>
                </div>

                {inventoryLoading && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((placeholder) => (
                            <div key={placeholder} className="bg-white border border-gray-200 rounded-2xl overflow-hidden animate-pulse">
                                <div className="h-52 bg-gray-100" />
                                <div className="p-5 space-y-3">
                                    <div className="h-3 bg-gray-100 rounded w-2/3" />
                                    <div className="h-5 bg-gray-200 rounded w-4/5" />
                                    <div className="h-3 bg-gray-100 rounded w-1/2" />
                                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                                        <div className="h-5 bg-gray-200 rounded w-20" />
                                        <div className="h-9 bg-gray-200 rounded-full w-28" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {!inventoryLoading && inventoryError && (
                    <div className="bg-red-50 rounded-2xl border border-red-100 p-8 text-red-700 text-center">
                        {inventoryError}
                    </div>
                )}

                {!inventoryLoading && !inventoryError && filtered.length === 0 && (
                    <div className="bg-white rounded-2xl border border-gray-200 p-8 text-gray-500 text-center">
                        No products found{searchInput.trim() ? ' for this search.' : ' for this category.'}
                    </div>
                )}

                {!inventoryLoading && !inventoryError && filtered.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filtered.map((product) => (
                            <ProductCard key={product.id} product={product} onAdd={handleAdd} />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}