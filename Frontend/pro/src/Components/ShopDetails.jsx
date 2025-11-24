import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const ShopDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [shop, setShop] = useState(null);
  const [error, setError] = useState(null);
  const [toasts, setToasts] = useState([]);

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

  // -------------------------
  // Load Cart from localStorage
  // -------------------------
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  // -------------------------
  // Save cart to LocalStorage
  // -------------------------
  const saveCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // -------------------------
  // Add to Cart Function
  // -------------------------
  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem._id === item._id);
    let newCart;
    
    if (existingItem) {
      newCart = cart.map(cartItem =>
        cartItem._id === item._id
          ? { ...cartItem, quantity: (cartItem.quantity || 1) + 1 }
          : cartItem
      );
    } else {
      newCart = [...cart, { ...item, quantity: 1 }];
    }
    
    saveCart(newCart);
    showToast(`🎉 ${item.name} added to cart!`, "success");
  };

  // -------------------------
  // Add to Wishlist Function
  // -------------------------
  const addToWishlist = (item) => {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    const exists = wishlist.find((w) => w._id === item._id);
    if (exists) {
      showToast("❤️ Already in wishlist!", "warning");
      return;
    }

    wishlist.push(item);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    showToast("❤️ Added to wishlist!", "success");
  };

  // -------------------------
  // Fetch Shop Details and Items
  // -------------------------
  const fetchShopDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log("Fetching shop details for ID:", id);

      // Try multiple possible API endpoints
      const endpoints = [
        `http://localhost:3000/api/shops/${id}/items`,
        `http://localhost:3000/api/shop/${id}/items`,
        `http://localhost:3000/api/shops/${id}`,
        `http://localhost:3000/api/shop/${id}`
      ];

      let shopData = null;
      let itemsData = null;

      // Try to fetch shop info first
      try {
        const shopRes = await fetch(`http://localhost:3000/api/shops/${id}`);
        if (shopRes.ok) {
          shopData = await shopRes.json();
          console.log("Shop data:", shopData);
        }
      } catch (shopError) {
        console.log("Could not fetch shop details:", shopError);
      }

      // Try different item endpoints
      for (const endpoint of endpoints) {
        try {
          console.log("Trying endpoint:", endpoint);
          const res = await fetch(endpoint);
          
          if (res.ok) {
            const data = await res.json();
            console.log("Response from", endpoint, ":", data);
            
            // Handle different response structures
            if (Array.isArray(data)) {
              itemsData = data;
              break;
            } else if (data.data && Array.isArray(data.data)) {
              itemsData = data.data;
              break;
            } else if (data.items && Array.isArray(data.items)) {
              itemsData = data.items;
              break;
            } else if (data.shop && Array.isArray(data.shop.items)) {
              itemsData = data.shop.items;
              break;
            }
          }
        } catch (endpointError) {
          console.log("Endpoint failed:", endpoint, endpointError);
          continue;
        }
      }

      // If no items found through endpoints, check if shop data has items
      if (!itemsData && shopData) {
        if (Array.isArray(shopData.items)) {
          itemsData = shopData.items;
        } else if (shopData.data && Array.isArray(shopData.data.items)) {
          itemsData = shopData.data.items;
        }
      }

      setShop(shopData?.data || shopData || { name: "Shop", address: "Loading..." });
      setItems(itemsData || []);
      
      if (!itemsData || itemsData.length === 0) {
        setError("No items found for this shop. The shop might be empty or there might be an issue with the API.");
      }

    } catch (error) {
      console.error("Error fetching shop details:", error);
      setError(`Failed to load shop details: ${error.message}`);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchShopDetails();
  }, [id]);

  // Filter items based on search
  const filteredItems = items.filter(item =>
    item.name?.toLowerCase().includes(searchText.toLowerCase())
  );

  // Get random gradient for header
  const getRandomGradient = () => {
    const gradients = [
      'from-purple-600 to-blue-600',
      'from-green-600 to-emerald-600',
      'from-orange-500 to-red-500',
      'from-pink-600 to-rose-600',
    ];
    return gradients[Math.floor(Math.random() * gradients.length)];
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

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center">
        <div className="flex items-center space-x-2 mb-4">
          <div className="w-4 h-4 bg-spotify-green rounded-full animate-bounce"></div>
          <div className="w-4 h-4 bg-spotify-green rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
          <div className="w-4 h-4 bg-spotify-green rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
        </div>
        <p className="text-gray-400">Loading shop items...</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-white text-center max-w-md mx-auto p-6">
        <div className="text-6xl mb-4">⚠️</div>
        <h2 className="text-2xl font-bold text-red-500 mb-4">Error Loading Shop</h2>
        <p className="text-gray-300 mb-6">{error}</p>
        <div className="space-y-3">
          <button 
            onClick={fetchShopDetails}
            className="w-full bg-spotify-green text-white rounded-full py-3 font-semibold hover:bg-green-400 transition-colors"
          >
            Try Again
          </button>
          <button 
            onClick={() => navigate(-1)}
            className="w-full bg-gray-700 text-white rounded-full py-3 font-semibold hover:bg-gray-600 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Toast Notifications - Centered */}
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

      {/* Header with Gradient */}
      <div className={`bg-gradient-to-br ${getRandomGradient()} p-6 pt-12`}>
        <div className="max-w-7xl mx-auto">
          {/* Back Button */}
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors mb-6 group"
          >
            <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Back to shops</span>
          </button>
          
          {/* Shop Info */}
          <div className="flex items-center space-x-4 mb-4">
            <div className="text-4xl bg-black/20 rounded-full w-20 h-20 flex items-center justify-center">
              🛒
            </div>
            <div>
              <h1 className="text-4xl font-bold">{shop?.name || "Shop"}</h1>
              <p className="text-white/80 mt-1">{shop?.address || "Address not available"}</p>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center space-x-6 text-sm">
            <div className="flex items-center space-x-2 bg-black/20 rounded-full px-3 py-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <span>{items.length} items</span>
            </div>
            
            <div className="flex items-center space-x-2 bg-black/20 rounded-full px-3 py-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span>{cart.length} in cart</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-6">
        {/* Search Bar */}
        <div className="relative mb-8">
          <div className="flex items-center bg-gray-900 rounded-full px-4 py-3 border border-gray-700 focus-within:border-spotify-green transition-colors duration-200">
            <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search items in this shop..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="bg-transparent border-none outline-none text-white placeholder-gray-400 w-full"
            />
          </div>
        </div>

        {/* Debug Info - Remove in production */}
        <div className="mb-4 p-4 bg-gray-800 rounded-lg">
          <details className="text-sm">
            <summary className="cursor-pointer text-gray-400">Debug Info (Click to expand)</summary>
            <div className="mt-2 space-y-1 text-gray-300">
              <div>Shop ID: {id}</div>
              <div>Total Items: {items.length}</div>
              <div>Filtered Items: {filteredItems.length}</div>
              <div>API Response: {JSON.stringify(items.slice(0, 2), null, 2)}</div>
            </div>
          </details>
        </div>

        {/* Items Grid */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-white">All Items</h2>
            <span className="text-gray-400">{filteredItems.length} items</span>
          </div>
          
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredItems.map((item, index) => (
                <div
                  key={item._id || index}
                  className="bg-gray-900 rounded-xl p-4 hover:bg-gray-800 transition-all duration-200 group border border-gray-800 hover:border-spotify-green relative"
                >
                  {/* Wishlist Button */}
                  <button 
                    onClick={() => addToWishlist(item)}
                    className="absolute top-3 right-3 bg-gray-800 hover:bg-pink-600 text-gray-300 hover:text-white rounded-full w-8 h-8 flex items-center justify-center transition-all duration-200 z-10"
                    title="Add to Wishlist"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>

                  {/* Item Image/Icon */}
                  <div className="flex justify-center mb-3">
                    <div className="w-16 h-16 bg-gradient-to-br from-gray-700 to-gray-600 rounded-full flex items-center justify-center text-2xl">
                      {item.emoji || "📦"}
                    </div>
                  </div>

                  {/* Item Info */}
                  <div className="text-center mb-4">
                    <h3 className="text-white font-semibold text-lg group-hover:text-spotify-green transition-colors line-clamp-2">
                      {item.name}
                    </h3>
                    {item.category && (
                      <p className="text-gray-400 text-sm mt-1">{item.category}</p>
                    )}
                  </div>

                  {/* Price and Add to Cart */}
                  <div className="flex items-center justify-between">
                    <div className="text-spotify-green font-bold text-xl">
                      ₹{item.price}
                    </div>
                    <button
                      onClick={() => addToCart(item)}
                      className="bg-spotify-green text-white rounded-full w-10 h-10 flex items-center justify-center hover:scale-110 hover:bg-green-400 transition-all duration-200 group-hover:opacity-100"
                      title="Add to Cart"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </button>
                  </div>

                  {/* Item Description */}
                  {item.description && (
                    <p className="text-gray-400 text-sm mt-3 text-center line-clamp-2">
                      {item.description}
                    </p>
                  )}

                  {/* Additional Wishlist Button at Bottom */}
                  <button 
                    onClick={() => addToWishlist(item)}
                    className="w-full mt-3 bg-gray-800 hover:bg-pink-600 text-gray-300 hover:text-white rounded-lg py-2 text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    Add to Wishlist
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-gray-400 text-xl">No items found</p>
              <p className="text-gray-500 mt-2">
                {searchText ? "Try adjusting your search terms" : "This shop has no items yet"}
              </p>
            </div>
          )}
        </div>

        {/* Floating Cart Button */}
        {cart.length > 0 && (
          <div className="fixed bottom-6 right-6 z-40">
            <button
              onClick={() => navigate("/cart")}
              className="bg-spotify-green text-white rounded-full px-6 py-3 font-semibold shadow-lg hover:scale-105 transition-transform flex items-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span>View Cart ({cart.length})</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShopDetails;