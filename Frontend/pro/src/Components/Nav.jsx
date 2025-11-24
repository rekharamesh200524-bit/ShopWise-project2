import React from "react";
import { Link, useLocation } from "react-router-dom";

const Nav = () => {
  const location = useLocation();

  return (
    <nav className="bg-black border-b border-gray-800 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left side - Logo */}
        <div className="flex items-center space-x-8">
          <h1 className="text-2xl font-black text-white">ShopWise</h1>
          
          {/* Navigation Links */}
          <div className="flex items-center space-x-6">
            <Link 
              to="/home" 
              className={`font-medium transition-colors duration-200 ${
                location.pathname === "/" 
                  ? "text-[#1DB954]" 
                  : "text-gray-300 hover:text-white"
              }`}
            >
              Home
            </Link>
            <Link 
              to="/wishlist" 
              className={`font-medium transition-colors duration-200 ${
                location.pathname === "/shops" 
                  ? "text-[#1DB954]" 
                  : "text-gray-300 hover:text-white"
              }`}
            >
             WishList
            </Link>
            <Link 
              to="/cart" 
              className={`font-medium transition-colors duration-200 ${
                location.pathname === "/categories" 
                  ? "text-[#1DB954]" 
                  : "text-gray-300 hover:text-white"
              }`}
            >
              Cart
            </Link>
            <Link 
              to="/profile" 
              className={`font-medium transition-colors duration-200 ${
                location.pathname === "/profile" 
                  ? "text-[#1DB954]" 
                  : "text-gray-300 hover:text-white"
              }`}
            >
              Profile
            </Link>
          </div>
        </div>

        {/* Right side - Logout */}
        <button className="bg-[#1DB954] text-black py-2 px-6 rounded-full font-bold hover:bg-[#1ed760] hover:scale-105 transform transition-all duration-200 text-sm uppercase tracking-wider">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Nav;
