import "./index.css";
import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/home/Home";
import SignUp from "./pages/signup/SignUp";
import Category from "./pages/category/Category";
import Cart from "./pages/cart/Cart";
import Navbar from "./components/navbar/NavBar";
import Footer from "./components/footer/Footer";
import Login from "./pages/login/Login";

function App() {
  const [cartItems, setCartItems] = useState([]);

  // add course
  const addToCart = (course) => {
    setCartItems((prev) => [...prev, course]);
  };

  // remove course
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <>
      <Navbar cartItems={cartItems} />

      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/category" element={<Category addToCart={addToCart} />} />
        <Route
          path="/cart"
          element={
            <Cart cartItems={cartItems} removeFromCart={removeFromCart} />
          }
        />
        <Route path="/login" element={<Login />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;