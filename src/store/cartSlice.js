import { createSlice } from "@reduxjs/toolkit";

/* ── helpers for localStorage persistence ── */
const loadCart = () => {
  try {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const saveCart = (items) => {
  localStorage.setItem("cart", JSON.stringify(items));
};

/* ── slice ── */
const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: loadCart(),
  },
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const exist = state.items.find((i) => i.id === product.id);
      if (exist) {
        exist.qty = (exist.qty || 1) + 1;
      } else {
        state.items.push({ ...product, qty: 1 });
      }
      saveCart(state.items);
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload);
      saveCart(state.items);
    },
    updateQty(state, action) {
      const { id, qty } = action.payload;
      if (qty < 1) return;
      const item = state.items.find((i) => i.id === id);
      if (item) item.qty = qty;
      saveCart(state.items);
    },
    clearCart(state) {
      state.items = [];
      saveCart(state.items);
    },
  },
});

export const { addToCart, removeFromCart, updateQty, clearCart } =
  cartSlice.actions;

/* ── selectors ── */
export const selectCartItems = (state) => state.cart.items;
export const selectCartTotal = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.price * (i.qty || 1), 0);

export default cartSlice.reducer;
