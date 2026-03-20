import {BrowserRouter,Routes,Route,Navigate,useLocation} from "react-router-dom";
import { useSelector } from "react-redux";
import { selectTheme } from "./store/themeSlice";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./Pages/Home";
import Shop from "./Pages/Shop";
import ProductDetail from "./Pages/ProductDetail";
import Cart from "./Pages/Cart";
import Login from "./Pages/Login";
import Checkout from "./Pages/Checkout";
import Contact from "./Pages/Contact";
import Wishlist from "./Pages/Wishlist";

import {ToastProvider} from "./context/ToastContext";
import {AuthProvider,useAuth} from "./context/Authcontext";

function Protected({children}){
const {user}=useAuth();
const location = useLocation();
return user ? children : <Navigate to="/login" state={{ from: location }} replace />;
}

export default function App(){
const theme = useSelector(selectTheme);

return(

<ToastProvider>
<AuthProvider>

<BrowserRouter>

<div className={`app-wrapper theme-${theme}`} style={{
display:"flex",
flexDirection:"column",
minHeight:"100vh"
}}>

<Navbar/>

<main style={{flex:1}}>

<Routes>

<Route path="/" element={<Home/>}/>
<Route path="/shop" element={<Shop/>}/>
<Route path="/product/:id" element={<ProductDetail/>}/>
<Route path="/cart" element={<Cart/>}/>
<Route path="/wishlist" element={<Wishlist/>}/>
<Route path="/login" element={<Login/>}/>
<Route path="/contact" element={<Contact/>}/>

<Route path="/checkout" element={
<Protected>
<Checkout/>
</Protected>
}/>

</Routes>

</main>

<Footer/>

</div>

</BrowserRouter>

</AuthProvider>
</ToastProvider>

);
}