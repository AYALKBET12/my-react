import {useState} from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login"
import Admin from "./pages/Admin";
import cart from "./components/cart";

export default function App() {
    const [page , setPage] = useState("Home");
    const [cart , setCart] = useState([]);

    return (
        <div>
        <Navbar setPage={setPage} cartCount = {cart.length}/>
        {page === "home" && <Home cart={cart} setCart={setCart}/>}
        {page === "Login" && <Login/>}
        {page === "adimn" && <Admin/>}
        </div>
    );
}
