import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { motion } from 'framer-motion';

const DoctorLogin = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post('http://localhost:3000/doctor/login', {
        email,
        password,
      });

      if (res.status === 200) {
        const { token, doctor } = res.data;

        localStorage.setItem('token', token);
        localStorage.setItem('doctor', JSON.stringify(doctor));

        toast.success('Doctor logged in successfully!');
        setTimeout(() => {
          navigate('/doctor/home');
        }, 1500);
      }
    } catch (error) {
      toast.error('Invalid email or password');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 via-pink-100 to-red-100 px-4">
      <ToastContainer />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white/95 rounded-3xl shadow-lg p-8 border border-red-300"
      >
        <h2 className="text-3xl font-bold text-center text-red-600 mb-6">
          Doctor Login 👨‍⚕️
        </h2>

        <form className="space-y-5" onSubmit={handleLogin}>
          {/* Email Input */}
          <div>
            <label htmlFor="email" className="block text-gray-700 font-medium mb-1">
              Email:
            </label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="doctor@email.com"
              className="w-full px-4 py-2 border border-gray-300 text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
              required
            />
          </div>

          {/* Password Input */}
          <div>
            <label htmlFor="password" className="block text-gray-700 font-medium mb-1">
              Password:
            </label>
            <input
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2 border border-gray-300 text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-red-500 text-white py-3 rounded-full hover:bg-red-600 transition duration-300 font-semibold shadow-md hover:shadow-lg"
          >
            Login
          </button>
        </form>

        {/* Navigation to Register */}
        <p className="text-center text-sm text-gray-600 mt-4">
          Don&apos;t have an account?
        </p>
        <button
          onClick={() => navigate('/doctor/register')}
          className="w-full mt-2 text-green-700 border border-green-500 rounded-full py-2 hover:bg-green-100 transition"
        >
          Register as Doctor
        </button>
      </motion.div>
    </div>
  );
};

export default DoctorLogin;