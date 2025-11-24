import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [shops, setShops] = useState([]);  
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Fetch ALL shops
  useEffect(() => {
    const fetchShops = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/shops");
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        const data = await res.json();

        if (Array.isArray(data)) {
          setShops(data);
        } else if (data.data && Array.isArray(data.data)) {
          setShops(data.data);
        } else {
          setShops([]);
        }
        setLoading(false);
      } catch (err) {
        console.error("Error fetching shops:", err);
        setError("Failed to fetch shops. Please try again later.");
        setLoading(false);
      }
    };

    fetchShops();
  }, []);

  // Generate random gradient for cards
  const getRandomGradient = (index) => {
    const gradients = [
      'from-purple-600 to-blue-600',
      'from-green-600 to-emerald-600',
      'from-orange-500 to-red-500',
      'from-pink-600 to-rose-600',
      'from-indigo-600 to-purple-600',
      'from-teal-600 to-cyan-600',
      'from-amber-600 to-yellow-500',
      'from-lime-600 to-green-500'
    ];
    return gradients[index % gradients.length];
  };

  // Get random shop icon
  const getShopIcon = (index) => {
    const icons = ['🛒', '🏪', '🛍️', '🥦', '🍎', '🥩', '🧁', '☕', '🍞', '🥛'];
    return icons[index % icons.length];
  };

  // Calculate average price
  const getAveragePrice = (items) => {
    if (!items || items.length === 0) return '0.00';
    const total = items.reduce((sum, item) => sum + parseFloat(item.price || 0), 0);
    return (total / items.length).toFixed(2);
  };

  // Handle card click
  const handleShopClick = (shopId) => {
    navigate(`/shop/${shopId}`);
  };

  // Filter shops
  const filteredShops = Array.isArray(shops)
    ? shops.filter((shop) =>
        shop.name.toLowerCase().includes(searchText.toLowerCase())
      )
    : [];

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="flex items-center space-x-2">
        <div className="w-4 h-4 bg-spotify-green rounded-full animate-bounce"></div>
        <div className="w-4 h-4 bg-spotify-green rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
        <div className="w-4 h-4 bg-spotify-green rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
      </div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-white text-center">
        <div className="text-2xl text-red-500 mb-2">⚠️</div>
        <p className="text-gray-300">{error}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-spotify-green to-green-400 bg-clip-text text-transparent">
          ShopWise
        </h1>
        <p className="text-gray-400 mt-2">Find the best grocery prices near your location</p>
      </div>

      {/* Search Bar */}
      <div className="relative mb-8">
        <div className="flex items-center bg-gray-900 rounded-full px-4 py-3 border border-gray-700 focus-within:border-spotify-green transition-colors duration-200">
          <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search shops..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="bg-transparent border-none outline-none text-white placeholder-gray-400 w-full"
          />
        </div>
      </div>

      {/* Shops Section */}
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-white mb-6">Nearby Grocery Shops</h2>

        {filteredShops.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredShops.map((shop, index) => (
              <div
                key={shop._id}
                onClick={() => handleShopClick(shop._id)}
                className="group cursor-pointer transform hover:scale-105 transition-all duration-300"
              >
                {/* Card Container */}
                <div className="bg-gray-900 rounded-xl overflow-hidden shadow-2xl hover:shadow-green-500/10 transition-all duration-300">

                  {/* Card Header with Gradient */}
                  <div className={`relative h-32 bg-gradient-to-br ${getRandomGradient(index)} p-4`}>
                    <div className="absolute top-4 left-4 text-3xl">
                      {getShopIcon(index)}
                    </div>

                    {/* CLICKABLE ARROW BUTTON */}
                    <div className="absolute bottom-4 right-4 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <div
                        onClick={(e) => {
                          e.stopPropagation();  
                          handleShopClick(shop._id);
                        }}
                        className="w-12 h-12 bg-spotify-green rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer"
                      >
                        <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>

                    {/* Price Badge */}
                    <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
                      <span className="text-white text-sm font-semibold">
                        ${getAveragePrice(shop.items)}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-4">
                    <h3 className="text-white font-bold text-lg truncate group-hover:text-spotify-green transition-colors">
                      {shop.name}
                    </h3>
                    <p className="text-gray-400 text-sm mt-1 truncate">{shop.address}</p>

                    {/* Stats */}
                    <div className="flex items-center justify-between mt-3 text-xs text-gray-400">
                      <div className="flex items-center space-x-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        <span>{shop.items?.length || 0} items</span>
                      </div>

                      <div className="flex items-center space-x-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>Open</span>
                      </div>
                    </div>

                    {/* Popular Items */}
                    {shop.items && shop.items.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-gray-800">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs text-gray-400 font-semibold">POPULAR</span>
                          <span className="text-xs text-spotify-green">${getAveragePrice(shop.items)} avg</span>
                        </div>
                        <div className="space-y-1">
                          {shop.items.slice(0, 2).map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center text-sm">
                              <span className="text-gray-300 truncate flex-1">{item.name}</span>
                              <span className="text-spotify-green font-semibold ml-2">${item.price}</span>
                            </div>
                          ))}
                        </div>
                        {shop.items.length > 2 && (
                          <div className="text-xs text-gray-500 text-center mt-2">
                            +{shop.items.length - 2} more items
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="px-4 py-3 bg-gray-800/50 border-t border-gray-800">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-400">Tap to explore</span>
                      <div className="flex items-center space-x-1 text-spotify-green">
                        <span>View Shop</span>
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            ))}

          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🛒</div>
            <p className="text-gray-400 text-xl">No shops found</p>
            <p className="text-gray-500 mt-2">Try adjusting your search terms</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
