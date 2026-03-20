import { createSlice } from "@reduxjs/toolkit";

const filterSlice = createSlice({
  name: "filters",
  initialState: {
    searchTerm: "",
    category: "all",
    priceRange: "all", // "all" | "0-50" | "50-100" | "100-500" | "500-1000" | "1000+"
    gender: "all", // "all" | "mens" | "womens" | "unisex"
  },
  reducers: {
    setSearchTerm(state, action) {
      state.searchTerm = action.payload;
    },
    setCategory(state, action) {
      state.category = action.payload;
    },
    setPriceRange(state, action) {
      state.priceRange = action.payload;
    },
    setGender(state, action) {
      state.gender = action.payload;
    },
    clearFilters(state) {
      state.searchTerm = "";
      state.category = "all";
      state.priceRange = "all";
      state.gender = "all";
    },
  },
});

export const { setSearchTerm, setCategory, setPriceRange, setGender, clearFilters } =
  filterSlice.actions;

export const selectFilters = (state) => state.filters;

export default filterSlice.reducer;
