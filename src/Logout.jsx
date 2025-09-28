// src/Logout.jsx
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Optional: Verify if user is authenticated (if needed)
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    // Clear stored token or session data
    localStorage.removeItem('token');
    sessionStorage.clear(); // If you used sessionStorage
    // Redirect to login page
    navigate('/login');
  };

  return (
    <div className="h-screen w-screen bg-gradient-to-r from-purple-500 to-indigo-500 flex items-center justify-center">
      <div className="bg-white shadow-xl rounded-3xl p-10 flex flex-col items-center space-y-6">
        <h1 className="text-3xl font-bold text-gray-800">Welcome Back!</h1>
        <p className="text-gray-600">You are logged in successfully.</p>
        <button
          onClick={handleLogout}
          className="px-6 py-2 rounded-full bg-red-500 text-white font-semibold hover:bg-red-600 transition duration-300"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Logout;