import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="flex flex-wrap justify-between items-center bg-blue-600 text-white px-6 py-4 gap-6">
      <Link to="/" className="font-bold text-3xl">
        🛒 ShopEasy
      </Link>

      <div className="flex flex-wrap gap-6 items-center">
        <Link to="/" className="hover:text-yellow-300">
          Home
        </Link>

        {user ? (
          <>
            <span className="text-yellow-300 font-semibold">
              Hi, {user.name}! 👋
            </span>

            <Link to="/cart" className="hover:text-yellow-300">
              Cart
            </Link>

            <Link to="/myorders" className="hover:text-yellow-300">
              My Orders
            </Link>

            <button
              onClick={handleLogout}
              className="bg-white text-blue-600 px-4 py-1 rounded-lg font-semibold hover:bg-yellow-300 transition-colors"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-yellow-300">
              Login
            </Link>

            <Link
              to="/register"
              className="bg-white text-blue-600 px-4 py-1 rounded-lg font-semibold hover:bg-yellow-300 transition-colors"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
