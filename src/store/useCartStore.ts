import { create } from 'zustand';

interface CartItem {
    id: number;
    name: string;
    price: number;
    quantity: number;
}

interface CartState {
    items: CartItem[];
    addItem: (item: Omit<CartItem, 'quantity'>) => void;
    removeItem: (id: number) => void;
}

export const useCartStore = create<CartState>((set) => ({
    items: [],
    addItem: (product) => set((state) => {
        const existing = state.items.find((i) => i.id === product.id);
        if (existing) {
            return {
                items: state.items.map((i) => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)
            };
        }
        return { items: [...state.items, { ...product, quantity: 1 }] };
    }),
    removeItem: (id) => set((state) => ({
        items: state.items.filter((i) => i.id !== id)
    })),
}));
