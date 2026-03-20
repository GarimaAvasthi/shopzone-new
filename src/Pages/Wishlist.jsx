import { useSelector, useDispatch } from "react-redux";
import { selectWishlistItems, clearWishlist } from "../store/wishlistSlice";
import { useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";

export default function Wishlist() {
  const wishlist = useSelector(selectWishlistItems);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (wishlist.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-empty" style={{ margin: "20px auto" }}>
          <div className="empty-icon">❤️</div>
          <h2>Your Wishlist is Empty</h2>
          <p>Save items you love here for later!</p>
          <button 
            onClick={() => navigate("/shop")}
            className="btn-shop-now"
          >
            Explore Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="shop-page">
      <div className="shop-header">
        <h1 className="shop-title">My Wishlist</h1>
        <p className="shop-subtitle">
          Your favorite picks, all in one place.
        </p>
        <button 
          onClick={() => dispatch(clearWishlist())} 
          className="btn-clear-filters"
          style={{ marginTop: "20px" }}
        >
          Clear Wishlist
        </button>
      </div>

      <div className="shop-main">
        <div className="shop-results">
          <p className="results-count">
            Showing {wishlist.length} saved item{wishlist.length !== 1 ? "s" : ""}
          </p>
        </div>
        
        <div className="products-grid">
          {wishlist.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
