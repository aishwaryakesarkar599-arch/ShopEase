
import React, { useState } from 'react';
import { SiShopify } from "react-icons/si";
import { Link, useNavigate } from 'react-router-dom';
import { FaUserCircle } from "react-icons/fa";

function Navbar({ cart, wishlist }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [categoriesOpen, setCategoriesOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const navigate = useNavigate();
    const username = localStorage.getItem('username');

    function handleSearch(e) {
        e.preventDefault();

        if (searchTerm.trim()) {
            navigate(`/products?search=${encodeURIComponent(searchTerm.trim())}`);
            setSearchTerm('');
            setMenuOpen(false);
        }
    }

    function handleLogout() {
        localStorage.removeItem('access');
        localStorage.removeItem('refresh');
        localStorage.removeItem('username');

        setMenuOpen(false);
        navigate('/login');
    }

    return (
        <nav className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">

                <div className="flex items-center justify-between h-20">

                    <Link to="/" className="flex items-center gap-1 sm:gap-2 shrink-0">
                        <SiShopify className="text-blue-600 text-2xl sm:text-3xl" />
                        <span className="text-xl sm:text-2xl font-bold text-gray-900">
                            ShopEase
                        </span>
                    </Link>

                    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
                        <Link to="/" className="hover:text-blue-500 transition-colors">
                            Home
                        </Link>

                        <Link to="/products" className="hover:text-blue-500 transition-colors">
                            Shop
                        </Link>

                        <div className="relative">
                            <button
                                onClick={() => setCategoriesOpen(!categoriesOpen)}
                                className="flex items-center gap-1 hover:text-blue-500 transition-colors"
                            >
                                Categories <i className="bi bi-chevron-down text-xs"></i>
                            </button>

                            {categoriesOpen && (
                                <div className="absolute top-8 left-0 bg-white shadow-lg rounded-lg border border-gray-100 w-48 py-2">
                                    <Link to="/products" onClick={() => setCategoriesOpen(false)} className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-500">
                                        All Products
                                    </Link>
                                    <Link to="/products" onClick={() => setCategoriesOpen(false)} className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-500">
                                        Electronics
                                    </Link>
                                    <Link to="/products" onClick={() => setCategoriesOpen(false)} className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-500">
                                        Fashion
                                    </Link>
                                    <Link to="/products" onClick={() => setCategoriesOpen(false)} className="block px-4 py-2 hover:bg-blue-50 hover:text-blue-500">
                                        Home & Living
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>

                    <form
                        onSubmit={handleSearch}
                        className="hidden lg:flex items-center border border-gray-300 rounded-full px-4 py-2 w-72 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100 transition"
                    >
                        <i className="bi bi-search text-gray-400"></i>
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search products..."
                            className="outline-none border-none bg-transparent w-full px-3 text-sm"
                        />
                    </form>

                    <div className="flex items-center gap-3 sm:gap-5 text-gray-700">

                        <Link to="/wishlist" className="relative hover:text-blue-500 transition-colors">
                            <i className="bi bi-heart text-xl"></i>
                            <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                                {wishlist?.length || 0}
                            </span>
                        </Link>

                        <Link to="/cart" className="relative hover:text-blue-500 transition-colors">
                            <i className="bi bi-bag text-xl"></i>
                            <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                                {cart?.length || 0}
                            </span>
                        </Link>

                        {username ? (
                            <Link to="/profile" className="flex items-center gap-1 sm:gap-2 text-blue-600 font-semibold">
                                <FaUserCircle size={22} />
                                <span className="hidden sm:inline">{username}</span>
                            </Link>
                        ) : (
                            <Link
                                to="/login"
                                className="hidden sm:block bg-gray-900 text-white px-5 py-2 rounded-full text-sm hover:bg-blue-500 transition-colors"
                            >
                                Login
                            </Link>
                        )}

                        {username && (
                            <button
                                onClick={handleLogout}
                                className="hidden sm:block bg-blue-600 text-white px-5 py-2 rounded-full text-sm hover:bg-blue-700 transition-colors"
                            >
                                Logout
                            </button>
                        )}

                        <button
                            className="md:hidden text-xl"
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label="Toggle menu"
                        >
                            <i className={`bi ${menuOpen ? 'bi-x-lg' : 'bi-list'}`}></i>
                        </button>
                    </div>
                </div>

                {menuOpen && (
                    <div className="md:hidden border-t border-gray-100 py-5 flex flex-col gap-4 text-sm font-medium text-gray-700">

                        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>

                        <Link to="/products" onClick={() => setMenuOpen(false)}>Shop</Link>

                        <button
                            onClick={() => setCategoriesOpen(!categoriesOpen)}
                            className="text-left flex items-center justify-between"
                        >
                            Categories
                            <i className={`bi ${categoriesOpen ? 'bi-chevron-up' : 'bi-chevron-down'}`}></i>
                        </button>

                        {categoriesOpen && (
                            <div className="pl-4 flex flex-col gap-3">
                                <Link to="/products" onClick={() => { setMenuOpen(false); setCategoriesOpen(false); }}>
                                    All Products
                                </Link>
                                <Link to="/products" onClick={() => { setMenuOpen(false); setCategoriesOpen(false); }}>
                                    Electronics
                                </Link>
                                <Link to="/products" onClick={() => { setMenuOpen(false); setCategoriesOpen(false); }}>
                                    Fashion
                                </Link>
                                <Link to="/products" onClick={() => { setMenuOpen(false); setCategoriesOpen(false); }}>
                                    Home & Living
                                </Link>
                            </div>
                        )}

                        <Link to="/wishlist" onClick={() => setMenuOpen(false)}>Wishlist</Link>

                        <Link to="/cart" onClick={() => setMenuOpen(false)}>Cart</Link>

                        {username && (
                            <Link to="/profile" onClick={() => setMenuOpen(false)}>Profile</Link>
                        )}

                        {username ? (
                            <button onClick={handleLogout} className="text-left text-blue-600">
                                Logout
                            </button>
                        ) : (
                            <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
                        )}

                        <form
                            onSubmit={handleSearch}
                            className="flex items-center border border-gray-300 rounded-lg px-3 py-2"
                        >
                            <i className="bi bi-search text-gray-400"></i>
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Search products..."
                                className="outline-none bg-transparent w-full px-3"
                            />
                        </form>
                    </div>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
