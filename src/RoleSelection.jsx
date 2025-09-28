// src/RoleSelection.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const RoleSelection = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen px-6 overflow-hidden bg-gradient-to-br from-pink-200 via-white to-green-200">
      {/* 🌸 Background Icons */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Mother with child */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 0.1, y: 0 }}
          transition={{ duration: 1 }}
          className="absolute left-10 top-20 text-pink-400 text-[140px]"
        >
          👩‍🍼
        </motion.div>

        {/* HIV awareness ribbon */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.1 }}
          transition={{ delay: 0.5 }}
          className="absolute right-12 top-28 text-red-400 text-[120px]"
        >
          🎗️
        </motion.div>

        {/* Hospital cross */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.1 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-16 left-1/2 transform -translate-x-1/2 text-green-400 text-[150px]"
        >
          ➕
        </motion.div>
      </div>

      {/* 🌟 Quote */}
      <motion.div
        className="z-10 mb-8 text-center"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 italic drop-shadow">
          "Healing is a matter of time, but it is sometimes also a matter of
          opportunity."
        </h2>
        <p className="text-gray-600 mt-2">– Hippocrates</p>
      </motion.div>

      {/* ✨ Role Selection Card */}
      <motion.div
        className="relative z-10 w-full max-w-md bg-white/90 backdrop-blur-lg rounded-3xl shadow-xl border border-pink-200 p-8 text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Choose Login Type
        </h1>

        <div className="grid grid-cols-2 gap-6">
          {/* User Login */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/login")}
            className="py-4 bg-green-400 text-white font-semibold rounded-2xl shadow-md hover:bg-green-500 transition"
          >
            👤 User Login
          </motion.button>

          {/* Doctor Login */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/doctor/login")}
            className="py-4 bg-red-400 text-white font-semibold rounded-2xl shadow-md hover:bg-red-500 transition"
          >
            🩺 Doctor Login
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default RoleSelection;