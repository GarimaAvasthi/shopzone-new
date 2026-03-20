import { useAuth } from "../context/Authcontext";
import { useNavigate, useLocation } from "react-router-dom";

export default function Login(){

const {login} = useAuth();
const navigate = useNavigate();
const location = useLocation();

const handleLogin = () => {
  login();
  const from = location.state?.from?.pathname || "/cart";
  navigate(from, {replace: true});
};

return(
<div className="login-page">
  <div className="login-card">

    {/* decorative icon */}
    <div className="login-icon">🔐</div>

    <h1 className="login-title">Welcome Back</h1>
    <p className="login-subtitle">Sign in to access your cart, orders and more.</p>

    <button onClick={handleLogin} className="login-btn">
      Login as Guest
    </button>

    <p className="login-hint">No account needed — explore freely!</p>

  </div>
</div>
);
}