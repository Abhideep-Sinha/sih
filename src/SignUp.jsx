import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post('http://localhost:3000/register', {
        name,
        email,
        password
      });

      console.log(res.data);
      toast.success("Registered successfully!");
      navigate('/login');
    } catch (error) {
      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        const errMsg = error.response.data.message;

        if (
          errMsg.toLowerCase().includes("duplicate") ||
          errMsg.toLowerCase().includes("email already exists") ||
          errMsg.toLowerCase().includes("e11000")
        ) {
          toast.error("User already registered with this email.");
        } else {
          toast.error(errMsg);
        }
      } else {
        toast.error("Registration failed. Please try again.");
      }
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-gradient-to-br from-pink-100 via-green-100 to-red-100 px-4 overflow-hidden">

      {/* 🌨 Floating bubbles */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-white rounded-full"
            animate={{
              y: ['-10%', '110%'],
              x: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
            }}
            transition={{
              duration: 7 + Math.random() * 8,
              repeat: Infinity,
              ease: 'linear',
              delay: i * 0.2,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${-Math.random() * 150}px`,
              opacity: 0.15 + Math.random() * 0.3,
              width: `${2 + Math.random() * 3}px`,
              height: `${2 + Math.random() * 3}px`,
              filter: 'blur(1px)',
            }}
          />
        ))}
      </div>

      {/* ✨ Header */}
      <motion.div
        className="z-10 text-center mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-3xl md:text-4xl font-extrabold text-green-700 drop-shadow-xl">
          Hospital Connect 🏥
        </h1>
        <p className="text-pink-600 text-sm mt-2 drop-shadow">
          Create your account and manage health better
        </p>
      </motion.div>

      {/* 📝 Register Form */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg p-8 space-y-6 border border-green-300"
      >
        <motion.h2
          className="text-2xl font-semibold text-center text-gray-800"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Register Account
        </motion.h2>

        <form className="space-y-5" onSubmit={handleRegister}>
          {/* Name */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <label htmlFor="name" className="block mb-1 font-medium text-gray-700">
              Name:
            </label>
            <input
              type="text"
              id="name"
              name="Name"
              placeholder="john_doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </motion.div>

          {/* Email */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <label htmlFor="email" className="block mb-1 font-medium text-gray-700">
              Email:
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </motion.div>

          {/* Password */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <label htmlFor="password" className="block mb-1 font-medium text-gray-700">
              Password:
            </label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </motion.div>

          {/* Submit */}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full py-3 bg-green-500 text-white font-semibold rounded-full transition-all duration-300 hover:bg-green-600 shadow-md hover:shadow-lg"
          >
            Register
          </motion.button>
        </form>

        {/* Already have an account */}
        <motion.div
          className="text-center text-sm text-gray-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          Already have an account?
        </motion.div>

        <motion.button
          type="button"
          onClick={() => navigate('/login')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full py-3 text-pink-700 border border-pink-500 font-medium rounded-full hover:bg-pink-100 transition"
        >
          Login
        </motion.button>
      </motion.div>

      {/* ✅ ToastContainer */}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default Register;