
import { Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './App.css';

import Navbar from './Components/Navbar';
import Footer from './Components/Footer';

import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Checkout from './pages/Checkout';

import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';
import Profile from './pages/Profile';

function getUserStorageKey(type) {
  const email = localStorage.getItem('userEmail');
  return email ? `${type}_${email}` : type;
}

function App() {
  const [cart, setCart] = useState(() => {
  const savedCart = localStorage.getItem(getUserStorageKey('cart'));
  return savedCart ? JSON.parse(savedCart) : [];
});

const [wishlist, setWishlist] = useState(() => {
  const savedWishlist = localStorage.getItem(getUserStorageKey('wishlist'));
  return savedWishlist ? JSON.parse(savedWishlist) : [];
});

  const [backendMessage, setBackendMessage] = useState("");

 useEffect(() => {
  localStorage.setItem(getUserStorageKey('cart'), JSON.stringify(cart));
}, [cart]);

useEffect(() => {
  localStorage.setItem(getUserStorageKey('wishlist'), JSON.stringify(wishlist));
}, [wishlist]);

useEffect(() => {
  const loadUserData = () => {
    const savedCart = localStorage.getItem(getUserStorageKey('cart'));
    const savedWishlist = localStorage.getItem(getUserStorageKey('wishlist'));

    setCart(savedCart ? JSON.parse(savedCart) : []);
    setWishlist(savedWishlist ? JSON.parse(savedWishlist) : []);
  };

  window.addEventListener('user-login', loadUserData);

  return () => {
    window.removeEventListener('user-login', loadUserData);
  };
}, []);

  useEffect(() => {
  fetch("http://127.0.0.1:8000/api/")
    .then((response) => response.json())
    .then((data) => {
      setBackendMessage(data.message);
    })
    .catch((error) => {
      console.error("Backend connection error:", error);
    });
}, []);

  return (
    <>

    {backendMessage && (
  <p className="bg-blue-100 text-blue-700 p-3 text-center">
    Backend: {backendMessage}
  </p>
)}
      <Navbar cart={cart} wishlist={wishlist} />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              cart={cart}
              setCart={setCart}
              wishlist={wishlist}
              setWishlist={setWishlist}
            />
          }
        />

        <Route
          path="/products"
          element={
            <Products
              cart={cart}
              setCart={setCart}
              wishlist={wishlist}
              setWishlist={setWishlist}
            />
          }
        />

        <Route
          path="/products/:id"
          element={
            <ProductDetails
              setCart={setCart}
              wishlist={wishlist}
              setWishlist={setWishlist}
            />
          }
        />

        <Route
          path="/cart"
          element={<Cart cart={cart} setCart={setCart} />}
        />

        <Route
          path="/checkout"
          element={<Checkout cart={cart} setCart={setCart} />}
        />

        <Route
          path="/wishlist"
          element={
            <Wishlist
              wishlist={wishlist}
              setWishlist={setWishlist}
              cart={cart}
              setCart={setCart}
            />
          }
        />


        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
