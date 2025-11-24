import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const App = () => {
  const navigate = useNavigate()
  const [val, setVal] = useState({
    username: "",
    email: "",
    password: "",
    repassword: ""
  })

  const change = (e) => {
    setVal({ ...val, [e.target.name]: e.target.value })
  }

  const submit = async (e) => {
    e.preventDefault()
    if (val.password !== val.repassword) {
      alert("Incorrect Password!")
      return
    }
    try {
      const signup = await axios.post("http://localhost:3000/api/auth/signUp", val)
      console.log(signup.data.data);
      alert(signup.data.msg)
      navigate('/login')
    } catch (error) {
      if (error.response) {
        alert(error.response.data.msg);
      } else {
        alert("Something went wrong");
      }
    }
  }

  return (
    <div className="min-h-screen bg-black flex">
      {/* Left side - Brand section */}
      <div className="hidden md:flex md:w-1/2 lg:w-2/3 h-screen bg-gradient-to-b from-[#1DB954] to-black items-center justify-center p-8 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-[#1DB954]/20 rounded-full blur-2xl animate-bounce"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-white/5 rounded-full blur-lg animate-pulse delay-1000"></div>
        
        <div className="max-w-md text-center z-10">
          <h1 className="text-6xl font-black text-white mb-6">Shopwise</h1>
          <p className="text-xl text-white font-medium mb-8">Your smart grocery shopping companion</p>
          
          {/* Feature highlights */}
          <div className="space-y-4 text-left">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <span className="text-[#1DB954] font-bold">✓</span>
              </div>
              <span className="text-white">Smart shopping lists</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <span className="text-[#1DB954] font-bold">✓</span>
              </div>
              <span className="text-white">Price comparisons</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <span className="text-[#1DB954] font-bold">✓</span>
              </div>
              <span className="text-white">Personalized recommendations</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Form section with enhanced design */}
      <div className="w-full md:w-1/2 lg:w-1/3 flex items-center justify-center p-8 bg-black">
        <div className="w-full max-w-sm">
          {/* Stats Bar */}
         
          

          <h2 className="text-3xl font-bold text-white mb-2">Join Shopwise Today</h2>
          <p className="text-gray-400 mb-8">Start shopping smarter, not harder</p>
          
          <form onSubmit={submit} className="space-y-6">
            <div className="group">
              <label className="block text-sm font-medium text-gray-400 mb-2">Username</label>
              <input 
                type="text" 
                name='username' 
                value={val.username} 
                onChange={change}
                className="w-full px-4 py-3 bg-[#121212] border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#1DB954] focus:bg-[#1a1a1a] transition-all duration-300 group-hover:border-gray-600"
                placeholder="Enter your username"
                required
              />
            </div>

            <div className="group">
              <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
              <input 
                type="email" 
                name='email' 
                value={val.email} 
                onChange={change}
                className="w-full px-4 py-3 bg-[#121212] border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#1DB954] focus:bg-[#1a1a1a] transition-all duration-300 group-hover:border-gray-600"
                placeholder="name@example.com"
                required
              />
            </div>

            <div className="group">
              <label className="block text-sm font-medium text-gray-400 mb-2">Password</label>
              <input 
                type="password" 
                name='password' 
                value={val.password}  
                onChange={change}
                className="w-full px-4 py-3 bg-[#121212] border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#1DB954] focus:bg-[#1a1a1a] transition-all duration-300 group-hover:border-gray-600"
                placeholder="Enter your password"
                required
              />
            </div>

            <div className="group">
              <label className="block text-sm font-medium text-gray-400 mb-2">Confirm Password</label>
              <input 
                type="password" 
                name='repassword' 
                value={val.repassword} 
                onChange={change}
                className="w-full px-4 py-3 bg-[#121212] border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#1DB954] focus:bg-[#1a1a1a] transition-all duration-300 group-hover:border-gray-600"
                placeholder="Confirm your password"
                required
              />
            </div>

            <div>
              <button 
                type='submit' 
                className="w-full bg-[#1DB954] text-black py-4 px-4 rounded-full font-bold hover:bg-[#1ed760] hover:scale-105 transform transition-all duration-200 text-sm uppercase tracking-wider shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
              >
                <span>Create Account</span>
                <span>→</span>
              </button>
            </div>
          </form>

          

          <div className="mt-6 pt-6 border-t border-gray-800">
            <p className="text-gray-400 text-sm text-center">
              Already have an account?{' '}
              <button 
                onClick={() => navigate('/login')}
                className="text-white font-bold hover:text-[#1DB954] hover:underline transition-colors duration-200"
              >
                Log in here
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App