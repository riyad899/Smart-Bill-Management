import React, { useState } from 'react';
import { useBalance } from '../context/BalanceContext';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const navigate = useNavigate();
  const { user, logOut } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { balance } = useBalance();

  const handleLogout = async () => {
    await logOut();
    setDropdownOpen(false);
    navigate('/login');
  };

  return (
    <nav className="w-full bg-white shadow-md px-4 py-3">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* ✅ Logo */}
        <Link to="/" className="text-xl font-bold text-blue-600">BillManager</Link>

        {/* ✅ Center Links */}
        <div className="hidden md:flex space-x-6 text-gray-700 font-medium">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <Link to="/bills" className="hover:text-blue-600">Bills</Link>
          <Link to="/profile" className="hover:text-blue-600">My Profile</Link>
        </div>

        {/* ✅ Right Side: Conditional */}
        <div className="flex items-center space-x-4">
          {!user ? (
            <>
              <Link
                to="/login"
                className="text-sm px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="text-sm px-4 py-2 bg-gray-100 text-gray-800 rounded hover:bg-gray-200"
              >
                Register
              </Link>
            </>
          ) : (
            <div className="relative">
              {/* ✅ Profile Icon */}
              <button
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="flex items-center space-x-2 relative"
              >
                <img
                  src={user.photoURL || 'https://i.ibb.co/2kRz4Hv/default-user.png'}
                  alt="User"
                  className="w-8 h-8 rounded-full border"
                />
              </button>

              {/* ✅ Dropdown */}
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white shadow-md rounded-md py-2 z-10">
                  <div className="px-4 py-2 text-sm text-gray-700 flex flex-col gap-2">
                    <span className="font-bold">Balance:</span>
                    <span className="text-green-600">৳{balance} BDT</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    Log Out
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};


