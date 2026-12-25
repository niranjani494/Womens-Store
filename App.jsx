
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route }
    from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Product from "./Pages/Product";
import Contact from "./Pages/Contact";
import Login from "./Pages/Login";
import Cart from "./Pages/Cart";
import "./App.css";

function App() {
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem("cart");
        return savedCart ? JSON.parse(savedCart) : [];
    });
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);
    // Add product to cart
    function addToCart(product) {
        const existing = cart.find(
            (item) => item.id === product.id
        );
        if (existing) {
            setCart(
                cart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            );
        } else {
            setCart([
                ...cart,
                { ...product, quantity: 1 }
            ]);
        }
        alert("Product added to cart!");
    }

    // Update product quantity
    function updateQuantity(id, amount) {
        setCart(cart.map((item) =>
            item.id === id
                ? { ...item, quantity: item.quantity + amount }
                : item
        )
            .filter((item) => item.quantity > 0)
        );
    }

    // Remove product
    function removeFromCart(id) {
        setCart(cart.filter((item) => item.id !== id));
    }

    const cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <BrowserRouter>
            <Navbar cartCount={cartCount} />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/products" element={<Product addToCart={addToCart} />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Login />} />
                <Route path="/cart" element={<Cart
                    cart={cart}
                    updateQuantity={updateQuantity}
                    removeFromCart={removeFromCart}
                />
                }
                />
            </Routes>
        </BrowserRouter>
    );
}
export default App;