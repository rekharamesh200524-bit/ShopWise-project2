import React, { useEffect, useState } from "react";

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("user");

      if (!storedUser) {
        return setUser(null);
      }

      const parsed = JSON.parse(storedUser);
      setUser(parsed);
    } catch (err) {
      console.error("Invalid JSON in localStorage:", err);
      localStorage.removeItem("user");
      setUser(null);
    }
  }, []);

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-black to-gray-900 flex items-center justify-center p-6">
        <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700 text-center max-w-md w-full">
          <div className="text-6xl mb-4">🎵</div>
          <h2 className="text-2xl font-bold text-white mb-2">No User Found</h2>
          <p className="text-gray-400 mb-6">Please login again to access your profile</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-green-500 hover:bg-green-600 text-black font-bold py-3 px-6 rounded-full transition-all duration-200 transform hover:scale-105"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-gray-900 p-4 sm:p-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-gray-800 p-3 rounded-full">
            <svg className="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-green-400">My Profile</h1>
        </div>

        {/* Profile Card */}
        <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700 shadow-2xl">
          {/* Profile Header */}
          <div className="flex items-center gap-6 mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold text-black">
                {user.username?.charAt(0).toUpperCase() || 'U'}
              </span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{user.username}</h2>
              <p className="text-gray-400">Active Member</p>
            </div>
          </div>

          {/* User Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Username Card */}
            <div className="bg-gray-700 rounded-xl p-4 border border-gray-600 hover:border-green-400 transition-all duration-200">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-gray-600 p-2 rounded-lg">
                  <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h3 className="text-gray-400 text-sm font-semibold">USERNAME</h3>
              </div>
              <p className="text-white text-lg font-medium">{user.username}</p>
            </div>

            {/* Email Card */}
            <div className="bg-gray-700 rounded-xl p-4 border border-gray-600 hover:border-green-400 transition-all duration-200">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-gray-600 p-2 rounded-lg">
                  <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-gray-400 text-sm font-semibold">EMAIL</h3>
              </div>
              <p className="text-white text-lg font-medium">{user.email}</p>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-8 pt-6 border-t border-gray-700">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="bg-gray-700 rounded-lg p-4">
                <p className="text-green-400 font-bold text-2xl">0</p>
                <p className="text-gray-400 text-sm">Orders</p>
              </div>
              <div className="bg-gray-700 rounded-lg p-4">
                <p className="text-green-400 font-bold text-2xl">0</p>
                <p className="text-gray-400 text-sm">Favorites</p>
              </div>
              <div className="bg-gray-700 rounded-lg p-4">
                <p className="text-green-400 font-bold text-2xl">New</p>
                <p className="text-gray-400 text-sm">Member</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button className="flex-1 bg-green-500 hover:bg-green-600 text-black font-bold py-4 px-6 rounded-full transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Edit Profile
            </button>
            <button className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-bold py-4 px-6 rounded-full transition-all duration-200 border border-gray-600 flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Sign Out
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
            <h3 className="text-lg font-semibold text-green-400 mb-4">Recent Activity</h3>
            <div className="text-center py-8">
              <div className="text-4xl mb-2">📊</div>
              <p className="text-gray-400">No recent activity</p>
              <p className="text-gray-500 text-sm">Start shopping to see your activity here</p>
            </div>
          </div>
          
          <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
            <h3 className="text-lg font-semibold text-green-400 mb-4">Account Status</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Email Verified</span>
                <span className="bg-green-500 text-black text-xs font-bold px-2 py-1 rounded-full">Verified</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Member Since</span>
                <span className="text-white">Recently</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Account Type</span>
                <span className="text-white">Standard</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;