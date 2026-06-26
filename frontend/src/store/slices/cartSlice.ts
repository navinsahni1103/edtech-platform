import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface CartItem {
  id: string;
  title: string;
  thumbnail: string;
  price: number;
  discountPrice?: number;
  instructor: string;
}

interface CartState {
  items: CartItem[];
  totalPrice: number;
  totalItems: number;
}

// Load cart from localStorage on page refresh
const loadCartFromStorage = (): CartState => {
  if (typeof window === "undefined") {
    return { items: [], totalPrice: 0, totalItems: 0 };
  }
  try {
    const saved = localStorage.getItem("cart");
    return saved
      ? JSON.parse(saved)
      : { items: [], totalPrice: 0, totalItems: 0 };
  } catch {
    return { items: [], totalPrice: 0, totalItems: 0 };
  }
};

// Save cart to localStorage
const saveCartToStorage = (state: CartState) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("cart", JSON.stringify(state));
  }
};

const initialState: CartState = loadCartFromStorage();

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const exists = state.items.find((item) => item.id === action.payload.id);
      if (!exists) {
        state.items.push(action.payload);
        state.totalItems += 1;
        state.totalPrice +=
          action.payload.discountPrice || action.payload.price;
        saveCartToStorage(state);
      }
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      const item = state.items.find((item) => item.id === action.payload);
      if (item) {
        state.totalPrice -= item.discountPrice || item.price;
        state.totalItems -= 1;
        state.items = state.items.filter((item) => item.id !== action.payload);
        saveCartToStorage(state);
      }
    },
    clearCart: (state) => {
      state.items = [];
      state.totalPrice = 0;
      state.totalItems = 0;
      saveCartToStorage(state);
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;