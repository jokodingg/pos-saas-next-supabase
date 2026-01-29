import { create } from 'zustand';

export type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

type CartStore = {
  items: CartItem[];
  addItem: (product: any) => void;
  removeItem: (id: number) => void;
  increaseQty: (id: number) => void;
  decreaseQty: (id: number) => void;
  clearCart: () => void;
  // Selector otomatis buat hitung total (biar ga hitung manual di component)
  getTotalPrice: () => number; 
};

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],

  addItem: (product) => {
    const currentItems = get().items;
    const existingItem = currentItems.find((item) => item.id === product.id);

    if (existingItem) {
      // Kalau barang udah ada, tambah quantity-nya aja
      set({
        items: currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      });
    } else {
      // Kalau barang baru, masukin ke array
      set({
        items: [...currentItems, { 
            id: product.id, 
            name: product.name, 
            price: product.price, 
            quantity: 1 
        }],
      });
    }
  },

  removeItem: (id) => {
    set({ items: get().items.filter((item) => item.id !== id) });
  },

  increaseQty: (id) => {
    set({
      items: get().items.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      ),
    });
  },

  decreaseQty: (id) => {
    const currentItems = get().items;
    const targetItem = currentItems.find((item) => item.id === id);

    if (targetItem?.quantity === 1) {
      // Kalau sisa 1 dikurangin, hapus barangnya
      set({ items: currentItems.filter((item) => item.id !== id) });
    } else {
      set({
        items: currentItems.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        ),
      });
    }
  },

  clearCart: () => set({ items: [] }),

  getTotalPrice: () => {
    return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
  },
}));