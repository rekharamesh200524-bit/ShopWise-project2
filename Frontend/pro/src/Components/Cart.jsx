import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  const saveCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const increaseQty = (id) => {
    const updatedCart = cart.map(item =>
      item._id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    saveCart(updatedCart);
  };

  const decreaseQty = (id) => {
    const updatedCart = cart
      .map(item =>
        item._id === id ? { ...item, quantity: item.quantity - 1 } : item
      )
      .filter(item => item.quantity > 0);

    saveCart(updatedCart);
  };

  const removeItem = (id) => {
    const updatedCart = cart.filter(item => item._id !== id);
    saveCart(updatedCart);
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // ---------------- EMPTY CART ---------------------
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-black to-gray-900 text-white p-6">
        <div className="max-w-4xl mx-auto text-center mt-20">
          <div className="bg-gray-800 rounded-2xl p-12 shadow-2xl">
            <div className="text-6xl mb-6">🎵</div>
            <h1 className="text-4xl font-bold mb-4 text-green-400">Your cart is empty</h1>
            <p className="text-gray-400 text-lg mb-8">Add some amazing items to your cart and let the music play!</p>
            
            <button 
              onClick={() => navigate("/")}
              className="bg-green-500 hover:bg-green-600 text-black font-bold py-4 px-8 rounded-full text-lg transition-all duration-200 transform hover:scale-105"
            >
              Browse Shops
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- CART PAGE ---------------------
  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-gray-900 text-white p-4 sm:p-6">
      <div className="max-w-4xl mx-auto">
        
        {/* HEADER */}
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={() => navigate(-1)}
            className="bg-gray-800 hover:bg-gray-700 text-white p-3 rounded-full transition-all duration-200 hover:scale-105"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-3xl font-bold text-green-400">Your Cart</h1>
        </div>

        {/* CART ITEMS */}
        <div className="space-y-4 mb-8">
          {cart.map((item) => (
            <div 
              key={item._id} 
              className="bg-gray-800 rounded-2xl p-6 hover:bg-gray-750 transition-all duration-200 border border-gray-700"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                {/* Item Info */}
                <div className="flex-1 min-w-0">
                  <h2 className="text-xl font-semibold text-white truncate">{item.name}</h2>
                  <p className="text-green-400 font-bold text-lg">₹{item.price}</p>
                  <p className="text-gray-400">Subtotal: ₹{item.price * item.quantity}</p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3 bg-gray-900 rounded-full px-4 py-2">
                    <button 
                      onClick={() => decreaseQty(item._id)}
                      className="w-8 h-8 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center transition-colors duration-200 text-white font-bold"
                    >
                      -
                    </button>
                    <span className="text-white font-semibold min-w-8 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => increaseQty(item._id)}
                      className="w-8 h-8 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center transition-colors duration-200 text-white font-bold"
                    >
                      +
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button 
                    onClick={() => removeItem(item._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 transform hover:scale-105"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* TOTAL & CHECKOUT */}
        <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700 sticky bottom-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left">
              <h2 className="text-2xl font-bold text-green-400">Total: ₹{total}</h2>
              <p className="text-gray-400">{cart.length} item{cart.length !== 1 ? 's' : ''} in cart</p>
            </div>
            
            <button className="bg-green-500 hover:bg-green-600 text-black font-bold py-4 px-8 rounded-full text-lg transition-all duration-200 transform hover:scale-105 w-full sm:w-auto">
              Proceed to Checkout
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Cart;