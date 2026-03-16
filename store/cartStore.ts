import { create } from "zustand";
import { persist } from "zustand/middleware";
import { addToCart as apiAddToCart, createCart } from "@/lib/supabase/cart";

export interface CartItem {
  id: string;
  title: string;
  variantId: string;
  quantity: number;
  thumbnail: string;
  price: number;
}

interface CartStore {
  cartId: string | null;
  items: CartItem[];
  isOpen: boolean;
  isAdding: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: any, variant: any, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  totalItems: () => number;
  subtotal: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      cartId: null,
      items: [],
      isOpen: false,
      isAdding: false,
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      addItem: async (product, variant, quantity) => {
        set({ isAdding: true });
        try {
          // Initialize a mock or real cart if we don't have one
          const state = get();
          let currentCartId = state.cartId;
          
          if (!currentCartId) {
            const cartRes = await createCart();
            currentCartId = cartRes.id;
            set({ cartId: currentCartId });
          }

          // Trigger addToCart API
          if (currentCartId) {
            await apiAddToCart(currentCartId, variant.id, quantity);
          }

          // Update local state proactively
          const existingItemIndex = state.items.findIndex(
            (i) => i.variantId === variant.id
          );

          if (existingItemIndex > -1) {
            const updatedItems = [...state.items];
            updatedItems[existingItemIndex].quantity += quantity;
            set({ items: updatedItems });
          } else {
            const generatedId = "item_" + Date.now();
            const newItem: CartItem = {
              id: generatedId,
              title: `${product.title} - ${variant.title}`,
              variantId: variant.id,
              quantity,
              thumbnail: product.thumbnail,
              price: variant.calculated_price ?? variant.prices[0].amount / 100,
            };
            set({ items: [...state.items, newItem] });
          }
          
          set({ isOpen: true }); // Automatically open cart slide-out
        } catch (err) {
          console.error("Failed to add to cart", err);
        } finally {
          set({ isAdding: false });
        }
      },
      removeItem: (itemId) =>
        set((state) => ({
          items: state.items.filter((i) => i.id !== itemId),
        })),
      updateQuantity: (itemId, quantity) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.id === itemId ? { ...i, quantity: Math.max(1, quantity) } : i
          ),
        })),
      totalItems: () => get().items.reduce((total, item) => total + item.quantity, 0),
      subtotal: () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    }),
    {
      name: "delfer-cart-storage", // local storage key
      partialize: (state) => ({ cartId: state.cartId, items: state.items }), // Persist only cart data, skip UI state (isOpen, etc)
    }
  )
);
