import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import useAuthStore from "../store/useAuthStore";
import { Menu, Bell, Settings } from "lucide-react";

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="w-full bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Left: Logo */}
        <div
          onClick={() => navigate("/")}
          className="flex items-center space-x-3 cursor-pointer"
        >
          <div className="w-8 h-8 text-indigo-600">
            <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <g clipPath="url(#clip0_6_319)">
                <path d="M8.57829 8.57829C5.52816 11.6284 3.451 15.5145 2.60947 19.7452C1.76794 23.9758 2.19984 28.361 3.85056 32.3462C5.50128 36.3314 8.29667 39.7376 11.8832 42.134C15.4698 44.5305 19.6865 45.8096 24 45.8096C28.3135 45.8096 32.5302 44.5305 36.1168 42.134C39.7033 39.7375 42.4987 36.3314 44.1494 32.3462C45.8002 28.361 46.2321 23.9758 45.3905 19.7452C44.549 15.5145 42.4718 11.6284 39.4217 8.57829L24 24L8.57829 8.57829Z" />
              </g>
              <defs>
                <clipPath id="clip0_6_319"><rect width="48" height="48" fill="white" /></clipPath>
              </defs>
            </svg>
          </div>

          <span className="text-2xl font-bold tracking-tight text-gray-900">SlotSwapper</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-gray-700 font-medium hover:text-indigo-600 transition">Home</Link>
          {user && (
            <>
              <Link to="/dashboard" className="text-gray-700 font-medium hover:text-indigo-600 transition">Dashboard</Link>
              <Link to="/marketplace" className="text-gray-700 font-medium hover:text-indigo-600 transition">Marketplace</Link>
              <Link to="/swap-requests" className="text-gray-700 font-medium hover:text-indigo-600 transition">Requests</Link>
            </>
          )}
        </div>

        {/* Right: Icons / User Actions */}
        <div className="flex items-center space-x-5">
          {user ? (
            <>
              <button className="p-2 text-gray-600 hover:text-indigo-600 transition"><Settings className="w-5 h-5" /></button>
              <button className="p-2 text-gray-600 hover:text-indigo-600 transition"><Bell className="w-5 h-5" /></button>

              <div onClick={() => navigate("/profile")} className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-semibold cursor-pointer">
                {user?.name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || "U"}
              </div>

              <button onClick={logout} className="ml-2 px-4 py-2 bg-indigo-600 text-white rounded-full text-sm font-semibold hover:bg-indigo-700 transition">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-700 font-medium hover:text-indigo-600 transition">Login</Link>
              <Link to="/register" className="bg-indigo-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-indigo-700 transition">Register</Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden p-2 text-gray-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-sm px-6 py-4 space-y-4">
          <Link to="/" className="block text-gray-700 font-medium hover:text-indigo-600 transition">Home</Link>
          {user ? (
            <>
              <Link to="/dashboard" className="block text-gray-700 font-medium hover:text-indigo-600 transition">Dashboard</Link>
              <Link to="/marketplace" className="block text-gray-700 font-medium hover:text-indigo-600 transition">Marketplace</Link>
              <Link to="/swap-requests" className="block text-gray-700 font-medium hover:text-indigo-600 transition">Requests</Link>
              <button onClick={logout} className="block w-full text-left text-red-500 font-semibold mt-2">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="block text-gray-700 font-medium hover:text-indigo-600 transition">Login</Link>
              <Link to="/register" className="block bg-indigo-600 text-white px-4 py-2 rounded font-semibold hover:bg-indigo-700 transition">Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
