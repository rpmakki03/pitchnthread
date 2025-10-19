import { create } from 'zustand';
import { Product } from '@/lib/products';

export interface CartItem {
    product: Product;
    quantity: number;
    size: string;
}

interface CartStore {
    items: CartItem[];
    isOpen: boolean;
    addItem: (product: Product, size: string) => void;
    removeItem: (productId: string, size: string) => void;
    updateQuantity: (productId: string, size: string, quantity: number) => void;
    clearCart: () => void;
    toggleCart: () => void;
    getTotalPrice: () => number;
    getTotalItems: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
    items: [],
    isOpen: false,

    addItem: (product: Product, size: string) => {
        const { items } = get();
        const existingItem = items.find(
            item => item.product.id === product.id && item.size === size
        );

        if (existingItem) {
            set({
                items: items.map(item =>
                    item.product.id === product.id && item.size === size
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            });
        } else {
            set({
                items: [...items, { product, quantity: 1, size }]
            });
        }
    },

    removeItem: (productId: string, size: string) => {
        const { items } = get();
        set({
            items: items.filter(
                item => !(item.product.id === productId && item.size === size)
            )
        });
    },

    updateQuantity: (productId: string, size: string, quantity: number) => {
        if (quantity <= 0) {
            get().removeItem(productId, size);
            return;
        }

        const { items } = get();
        set({
            items: items.map(item =>
                item.product.id === productId && item.size === size
                    ? { ...item, quantity }
                    : item
            )
        });
    },

    clearCart: () => {
        set({ items: [] });
    },

    toggleCart: () => {
        set(state => ({ isOpen: !state.isOpen }));
    },

    getTotalPrice: () => {
        const { items } = get();
        return items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
    },

    getTotalItems: () => {
        const { items } = get();
        return items.reduce((total, item) => total + item.quantity, 0);
    }
}));


