import { StoreProvider, useStore } from './StoreContext';

export function CartProvider({ children }) {
    return <StoreProvider>{children}</StoreProvider>;
}

export function useCart() {
    return useStore();
}
