import { createSlice } from "@reduxjs/toolkit";

const loadWishlistFromLocal = () => {
  try {
    const serialized = localStorage.getItem("wishlistItems");
    if (serialized === null) return [];
    return JSON.parse(serialized);
  } catch (e) {
    return [];
  }
};

const saveWishlistToLocal = (items) => {
  try {
    localStorage.setItem("wishlistItems", JSON.stringify(items));
  } catch (e) {
    console.error("Could not save wishlist", e);
  }
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    items: loadWishlistFromLocal(),
  },
  reducers: {
    toggleWishlist: (state, action) => {
      const product = action.payload;
      const existingItem = state.items.find((i) => i.id === product.id);
      
      if (existingItem) {
        state.items = state.items.filter((i) => i.id !== product.id);
      } else {
        state.items.push(product);
      }
      saveWishlistToLocal(state.items);
    },
    clearWishlist: (state) => {
      state.items = [];
      saveWishlistToLocal(state.items);
    },
  },
});

export const { toggleWishlist, clearWishlist } = wishlistSlice.actions;

export const selectWishlistItems = (state) => state.wishlist.items;
export const selectIsInWishlist = (state, productId) => 
  state.wishlist.items.some(item => item.id === productId);

export default wishlistSlice.reducer;
