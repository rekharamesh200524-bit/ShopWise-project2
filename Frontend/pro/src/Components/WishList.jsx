import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const WishList = () => {
  const [wishlist, setWishlist] = useState([]);
  const [toasts, setToasts] = useState([]);
  const navigate = useNavigate();

  // -------------------------
  // Toast Notification System
  // -------------------------
  const showToast = (message, type = "success") => {
    const id = Date.now();
    const newToast = { id, message, type };
    setToasts(prev => [...prev, newToast]);
    
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id));
    }, 3000);
  };

  // Load wishlist from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlist(stored);
  }, []);

  // Remove item from wishlist
  const removeItem = (id) => {
    const updated = wishlist.filter((item) => item._id !== id);
    localStorage.setItem("wishlist", JSON.stringify(updated));
    setWishlist(updated);
    showToast("Item removed from wishlist", "success");
  };

  // Add item to cart
  const addToCart = (item) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find((c) => c._id === item._id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...item, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    showToast(`🛒 ${item.name} added to cart!`, "success");
  };

  // Clear entire wishlist
  const clearWishlist = () => {
    localStorage.removeItem("wishlist");
    setWishlist([]);
    showToast("Wishlist cleared", "success");
  };

  // Get toast styles based on type
  const getToastStyles = (type) => {
    switch (type) {
      case "success":
        return "bg-spotify-green text-white border-2 border-white shadow-lg flex items-center justify-center";
      case "error":
        return "bg-red-500 text-white border-2 border-white shadow-lg flex items-center justify-center";
      case "warning":
        return "bg-yellow-500 text-black border-2 border-white shadow-lg flex items-center justify-center";
      default:
        return "bg-spotify-green text-white border-2 border-white shadow-lg flex items-center justify-center";
    }
  };

  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-black to-gray-900 flex items-center justify-center p-6">
        <div className="text-center max-w-md mx-auto">
          <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700">
            <div className="text-6xl mb-4">❤️</div>
            <h2 className="text-2xl font-bold text-white mb-2">Your Wishlist is Empty</h2>
            <p className="text-gray-400 mb-6">Start adding items to your wishlist to see them here!</p>
            <button 
              onClick={() => navigate("/home")}
              className="bg-spotify-green hover:bg-green-600 text-black font-bold py-3 px-6 rounded-full transition-all duration-200 transform hover:scale-105"
            >
              Browse Shops
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-gray-900 text-white p-4 sm:p-6">
      {/* Toast Notifications */}
      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 space-y-2">
        {toasts.map((toast, index) => (
          <div
            key={toast.id}
            className={`px-8 py-4 rounded-full font-semibold transform transition-all duration-300 animate-in zoom-in ${getToastStyles(toast.type)}`}
            style={{
              animationDelay: `${index * 100}ms`,
              minWidth: '300px'
            }}
          >
            <span className="text-center">{toast.message}</span>
          </div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate(-1)}
              className="bg-gray-800 hover:bg-gray-700 text-white p-3 rounded-full transition-all duration-200 hover:scale-105"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div>
              <h1 className="text-3xl font-bold text-spotify-green">My Wishlist</h1>
              <p className="text-gray-400">{wishlist.length} item{wishlist.length !== 1 ? 's' : ''} saved</p>
            </div>
          </div>

          <button 
            onClick={clearWishlist}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-full transition-all duration-200 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Clear All
          </button>
        </div>

        {/* Wishlist Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlist.map((item) => (
            <div
              key={item._id}
              className="bg-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-spotify-green transition-all duration-200 group relative"
            >
              {/* Remove Button */}
              <button 
                onClick={() => removeItem(item._id)}
                className="absolute top-4 right-4 bg-gray-700 hover:bg-red-500 text-gray-300 hover:text-white rounded-full w-8 h-8 flex items-center justify-center transition-all duration-200 z-10"
                title="Remove from wishlist"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Item Image/Icon */}
              <div className="flex justify-center mb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-gray-700 to-gray-600 rounded-full flex items-center justify-center text-3xl">
                  {item.emoji || "📦"}
                </div>
              </div>

              {/* Item Info */}
              <div className="text-center mb-4">
                <h3 className="text-white font-semibold text-lg group-hover:text-spotify-green transition-colors line-clamp-2 mb-2">
                  {item.name}
                </h3>
                {item.category && (
                  <p className="text-gray-400 text-sm">{item.category}</p>
                )}
                <div className="text-spotify-green font-bold text-xl mt-2">
                  ₹{item.price}
                </div>
              </div>

              {/* Item Description */}
              {item.description && (
                <p className="text-gray-400 text-sm text-center line-clamp-2 mb-4">
                  {item.description}
                </p>
              )}

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={() => addToCart(item)}
                  className="w-full bg-spotify-green hover:bg-green-600 text-black font-semibold py-3 rounded-xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Add to Cart
                </button>

                <button 
                  onClick={() => removeItem(item._id)}
                  className="w-full bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Card */}
        <div className="mt-8 bg-gray-800 rounded-2xl p-6 border border-gray-700">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-spotify-green">Wishlist Summary</h3>
              <p className="text-gray-400">{wishlist.length} item{wishlist.length !== 1 ? 's' : ''} • Total value: ₹{wishlist.reduce((sum, item) => sum + item.price, 0)}</p>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={clearWishlist}
                className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-full transition-all duration-200 flex items-center gap-2"
              >
                Clear Wishlist
              </button>
              <button 
                onClick={() => navigate("/home")}
                className="bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-full transition-all duration-200 flex items-center gap-2"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>

        {/* Floating Cart Button */}
        <div className="fixed bottom-6 right-6 z-40">
          <button
            onClick={() => navigate("/cart")}
            className="bg-spotify-green text-white rounded-full px-6 py-3 font-semibold shadow-lg hover:scale-105 transition-transform flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span>View Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default WishList;