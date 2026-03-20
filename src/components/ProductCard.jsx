import React, { useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { toggleWishlist, selectIsInWishlist } from "../store/wishlistSlice";
import { useToast } from "../context/ToastContext";
import { useAuth } from "../context/Authcontext";

const ProductCard = React.memo(function ProductCard({ product }) {
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const { user } = useAuth();
  const navigate = useNavigate();
  const isWishlisted = useSelector(state => selectIsInWishlist(state, product.id));

  const handleAddToCart = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user) {
      showToast("Please login to add items to cart 🔒");
      setTimeout(() => navigate("/login"), 1500);
      return;
    }
    
    dispatch(addToCart(product));
    showToast("Added to cart ✅");
  }, [user, product, dispatch, showToast, navigate]);

  const handleToggleWishlist = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user) {
      showToast("Please login to use wishlist 🔒");
      setTimeout(() => navigate("/login"), 1500);
      return;
    }
    
    dispatch(toggleWishlist(product));
    showToast(isWishlisted ? "Removed from wishlist 💔" : "Added to wishlist ❤️");
  }, [user, product, dispatch, isWishlisted, showToast, navigate]);

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-card-link">
        <div className="product-card-image-wrapper">
          <img 
            src={product.thumbnail} 
            alt={product.title}
            className="product-card-image"
          />
          {product.discountPercentage && (
            <span className="product-discount-badge">
              -{Math.round(product.discountPercentage)}%
            </span>
          )}
          <button 
            className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
            onClick={handleToggleWishlist}
            title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
          >
            {isWishlisted ? "❤️" : "🤍"}
          </button>
          <div className="product-card-overlay">
            <button
              className="product-card-add-btn"
              onClick={handleAddToCart}
              title="Add to cart"
            >
              🛒 Add to Cart
            </button>
          </div>
        </div>
      </Link>
      
      <div className="product-card-info">
        <Link to={`/product/${product.id}`} className="product-card-title-link">
          <h3 className="product-card-title">{product.title}</h3>
        </Link>
        
        <div className="product-card-rating">
          {product.rating && (
            <>
              <span className="rating-star">⭐</span>
              <span className="rating-value">{product.rating.toFixed(1)}</span>
            </>
          )}
        </div>
        
        <div className="product-card-price-section">
          <span className="product-card-price">${product.price}</span>
          {product.discountPercentage && (
            <span className="product-card-original-price">
              ${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}
            </span>
          )}
        </div>
        
        <button
          className="product-card-quick-add"
          onClick={handleAddToCart}
        >
          Quick Add
        </button>
      </div>
    </div>
  );
});

export default ProductCard;
