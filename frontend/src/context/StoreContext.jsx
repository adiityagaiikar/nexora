import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { apiRequest } from '../services/api';

const StoreContext = createContext(null);

const FALLBACK_IMAGE =
    'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=80';

const hasCyrillic = (value) => /[\u0400-\u04FF]/.test(String(value || ''));

const toEnglishish = (value) => {
    const text = String(value || '').trim();
    if (!text) return '';
    if (hasCyrillic(text)) return '';
    return text;
};

const normalizeProduct = (product) => {
    const type = toEnglishish(product.type) || 'Gear';
    const category = toEnglishish(product.category) || type;
    const name = toEnglishish(product.name) || `NEXORA ${type}`;
    const tag = toEnglishish(product.tag) || null;
    const specs = toEnglishish(product.specs) || '';

    const image = product.image_url || product.image || FALLBACK_IMAGE;
    const price = Number(product.price_inr ?? product.price ?? 0);
    const stableKey = `${name}|${type}|${price}`;

    return {
        id: product.id ?? stableKey,
        name,
        type,
        category,
        price,
        image,
        tag,
        specs,
        stockCount: product.stock_count ?? 0,
    };
};

const sameProduct = (left, right) => String(left) === String(right);

export function StoreProvider({ children }) {
    const [inventory, setInventory] = useState([]);
    const [inventoryLoading, setInventoryLoading] = useState(true);
    const [inventoryError, setInventoryError] = useState('');

    const [items, setItems] = useState(() => {
        try {
            const stored = localStorage.getItem('nexora_cart');
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
    });

    const [isCartOpen, setIsCartOpen] = useState(false);

    useEffect(() => {
        localStorage.setItem('nexora_cart', JSON.stringify(items));
    }, [items]);

    const fetchInventory = useCallback(async () => {
        setInventoryLoading(true);
        setInventoryError('');

        try {
            const data = await apiRequest('/api/products');

            const products = Array.isArray(data?.products) ? data.products : [];
            const normalized = products.map(normalizeProduct);
            const deduped = Array.from(
                new Map(
                    normalized.map((p) => [`${p.id}|${p.name}|${p.type}|${p.price}`, p])
                ).values()
            );
            setInventory(deduped);
        } catch (error) {
            setInventoryError(error.message || 'Failed to load catalog.');
            setInventory([]);
        } finally {
            setInventoryLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchInventory();
    }, [fetchInventory]);

    const addItem = useCallback((product) => {
        setItems((prev) => {
            const existing = prev.find((entry) => sameProduct(entry.id, product.id));
            if (existing) {
                return prev.map((entry) => (
                    sameProduct(entry.id, product.id)
                        ? { ...entry, quantity: entry.quantity + 1 }
                        : entry
                ));
            }

            return [...prev, { ...product, quantity: 1 }];
        });
        setIsCartOpen(true);
        toast.success(`${product.name} added to cart.`);
    }, []);

    const removeItem = useCallback((productId) => {
        setItems((prev) => prev.filter((entry) => !sameProduct(entry.id, productId)));
    }, []);

    const updateQuantity = useCallback((productId, quantity) => {
        if (quantity <= 0) {
            removeItem(productId);
            return;
        }

        setItems((prev) => prev.map((entry) => (
            sameProduct(entry.id, productId) ? { ...entry, quantity } : entry
        )));
    }, [removeItem]);

    const clearCart = useCallback(() => {
        setItems([]);
    }, []);

    const openCart = useCallback(() => setIsCartOpen(true), []);
    const closeCart = useCallback(() => setIsCartOpen(false), []);

    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const value = useMemo(() => ({
        inventory,
        inventoryLoading,
        inventoryError,
        refreshInventory: fetchInventory,
        items,
        itemCount,
        subtotal,
        isCartOpen,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        openCart,
        closeCart,
    }), [
        addItem,
        clearCart,
        closeCart,
        fetchInventory,
        inventory,
        inventoryError,
        inventoryLoading,
        isCartOpen,
        itemCount,
        items,
        openCart,
        removeItem,
        subtotal,
        updateQuantity,
    ]);

    return (
        <StoreContext.Provider value={value}>
            {children}
        </StoreContext.Provider>
    );
}

export function useStore() {
    const context = useContext(StoreContext);
    if (!context) {
        throw new Error('useStore must be used inside <StoreProvider>');
    }

    return context;
}
