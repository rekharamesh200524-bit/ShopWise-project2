import React from "react";
import SignUp from "./Components/SignUp.jsx";
import Login from "./Components/Login.jsx";
import { Route, Routes } from "react-router-dom";
import Home from "./Components/Home.jsx";
import Nav from "./Components/Nav.jsx";
import Profile from "./Components/Profile.jsx";
import ShopDetails from "./Components/ShopDetails.jsx";
import Cart from "./Components/Cart.jsx";
import { AuthProvider } from "./AuthContext";
import WishList from "./Components/WishList";
const App = () => {
  return (
    <>
      <Nav />
       <AuthProvider>
 
      <Routes>
        <Route path="/" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/wishlist" element={<WishList />} />
        <Route path="/profile" element={<Profile />} />
    
        <Route path="/cart" element={<Cart/>}/>

        {/* FIXED ROUTES */}
        <Route path="/shop/:id" element={<ShopDetails />} />
        <Route path="/shop/:id/items" element={<ShopDetails />} />
      </Routes>
          
    </AuthProvider>
    </>
  );
};

export default App;
