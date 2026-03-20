import { useEffect, useState, useMemo, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  selectFilters,
  setSearchTerm,
  setCategory,
  setPriceRange,
  setGender,
  clearFilters,
} from "../store/filterSlice";
import ProductCard from "../components/ProductCard";

/* ── price‑range helper ── */
const matchesPriceRange = (price, range) => {
  switch (range) {
    case "0-50":
      return price >= 0 && price <= 50;
    case "50-100":
      return price > 50 && price <= 100;
    case "100-500":
      return price > 100 && price <= 500;
    case "500-1000":
      return price > 500 && price <= 1000;
    case "1000+":
      return price > 1000;
    default:
      return true; // "all"
  }
};

const priceRanges = [
  { value: "all", label: "All Prices" },
  { value: "0-50", label: "Under $50" },
  { value: "50-100", label: "$50 – $100" },
  { value: "100-500", label: "$100 – $500" },
  { value: "500-1000", label: "$500 – $1 000" },
  { value: "1000+", label: "Over $1 000" },
];

const genders = [
  { value: "all", label: "All Genders" },
  { value: "mens", label: "Men's" },
  { value: "womens", label: "Women's" },
  { value: "unisex", label: "Unisex / Other" },
];

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const dispatch = useDispatch();
  const { searchTerm, category, priceRange, gender } = useSelector(selectFilters);

  /* ── fetch products once ── */
  useEffect(() => {
    setLoading(true);
    fetch("https://dummyjson.com/products?limit=200")
      .then((r) => r.json())
      .then((d) => {
        setProducts(d.products);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  /* ── derived data (memoised) ── */
  const categories = useMemo(
    () => ["all", ...new Set(products.map((p) => p.category))],
    [products]
  );

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCat =
        category === "all" || product.category === category;
      const matchesPrice = matchesPriceRange(product.price, priceRange);
      
      let matchesGender = true;
      if (gender !== "all") {
        const cat = product.category || "";
        if (gender === "mens") {
          matchesGender = cat.includes("mens");
        } else if (gender === "womens") {
          matchesGender = cat.includes("womens");
        } else {
          matchesGender = !cat.includes("mens") && !cat.includes("womens");
        }
      }

      return matchesSearch && matchesCat && matchesPrice && matchesGender;
    });
  }, [products, searchTerm, category, priceRange, gender]);

  /* ── stable callbacks ── */
  const handleSearchChange = useCallback(
    (e) => dispatch(setSearchTerm(e.target.value)),
    [dispatch]
  );
  const handleCategoryChange = useCallback(
    (e) => dispatch(setCategory(e.target.value)),
    [dispatch]
  );
  const handlePriceChange = useCallback(
    (e) => dispatch(setPriceRange(e.target.value)),
    [dispatch]
  );
  const handleGenderChange = useCallback(
    (e) => dispatch(setGender(e.target.value)),
    [dispatch]
  );
  const handleClearFilters = useCallback(
    () => dispatch(clearFilters()),
    [dispatch]
  );

  /* ── loading state ── */
  if (loading) {
    return (
      <div className="shop-loading">
        <div className="loading-spinner"></div>
        <p>Loading products...</p>
      </div>
    );
  }

  return (
    <div className="shop-page">
      <div className="shop-header">
        <h1 className="shop-title">Our Products</h1>
        <p className="shop-subtitle">
          Discover amazing products at unbeatable prices
        </p>
      </div>

      <div className="shop-layout">
        {/* ── SIDEBAR FILTERS ── */}
        <aside className="shop-sidebar">
          <div className="sidebar-header">
            <h3 className="sidebar-title">Filters</h3>
            <button className="btn-clear-filters-sm" onClick={handleClearFilters}>
              Reset
            </button>
          </div>

          {/* Search */}
          <div className="sidebar-section">
            <label className="sidebar-label">Search</label>
            <div className="sz-sidebar-search">
              <span className="sz-search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="sz-search-input"
              />
            </div>
          </div>

          {/* Category */}
          <div className="sidebar-section">
            <label className="sidebar-label">Category</label>
            <select
              value={category}
              onChange={handleCategoryChange}
              className="category-select sidebar-select"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div className="sidebar-section">
            <label className="sidebar-label">Price Range</label>
            <div className="price-range-options">
              {priceRanges.map((pr) => (
                <label key={pr.value} className="price-radio-label">
                  <input
                    type="radio"
                    name="priceRange"
                    value={pr.value}
                    checked={priceRange === pr.value}
                    onChange={handlePriceChange}
                  />
                  <span>{pr.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Gender */}
          <div className="sidebar-section">
            <label className="sidebar-label">Gender</label>
            <div className="price-range-options">
              {genders.map((g) => (
                <label key={g.value} className="price-radio-label">
                  <input
                    type="radio"
                    name="gender"
                    value={g.value}
                    checked={gender === g.value}
                    onChange={handleGenderChange}
                  />
                  <span>{g.label}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* ── MAIN CONTENT ── */}
        <div className="shop-main">
          <div className="shop-results">
            <p className="results-count">
              Showing {filteredProducts.length} product
              {filteredProducts.length !== 1 ? "s" : ""}
            </p>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="cart-empty" style={{ margin: "20px auto" }}>
              <div className="empty-icon" style={{ filter: "none", opacity: 0.5 }}>🔍</div>
              <h2>No products found</h2>
              <p>Try adjusting your search or filter criteria</p>
              <button onClick={handleClearFilters} className="btn-shop-now">
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
