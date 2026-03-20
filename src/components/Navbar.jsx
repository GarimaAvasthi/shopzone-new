import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { selectCartItems } from "../store/cartSlice";
import { toggleTheme, selectTheme } from "../store/themeSlice";
import { selectWishlistItems } from "../store/wishlistSlice";
import { useAuth } from "../context/Authcontext";

export default function Navbar(){

const cart = useSelector(selectCartItems);
const wishlist = useSelector(selectWishlistItems);
const theme = useSelector(selectTheme);
const dispatch = useDispatch();
const {user, logout}=useAuth();
const navigate = useNavigate();

const handleLogout = () => {
  logout();
  navigate("/");
};

return (

<div className="navbar">
  {/* LEFT LOGO */}
  <Link to="/" className="navbar-logo">
    ShopZone
  </Link>

  {/* RIGHT MENU */}
  <div className="navbar-menu">
    <Link to="/" className="navbar-link">Home</Link>
    <Link to="/shop" className="navbar-link">Shop</Link>
    <Link to="/wishlist" className="navbar-link">
      ❤️ Wishlist ({wishlist.length})
    </Link>
    <Link to="/cart" className="navbar-link">
      🛒 Cart ({cart.length})
    </Link>
    
    {/* Theme Toggle */}
    <button
      onClick={() => dispatch(toggleTheme())}
      className="navbar-btn theme-toggle-btn"
      title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
    >
      {theme === "light" ? "🌙" : "☀️"}
    </button>

    {user ? (
      <button onClick={handleLogout} className="navbar-btn navbar-btn-logout">
        Logout
      </button>
    ) : (
      <Link to="/login" className="navbar-btn navbar-btn-login">
        Login
      </Link>
    )}
  </div>
</div>

);
}
