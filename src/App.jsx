// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Register from './SignUp.jsx';
import Login from './Login.jsx';
import Logout from './Logout.jsx';
import Home from './Home.jsx';
import DoctorLogin from './DoctorLogin.jsx';   // ✅ Import DoctorLogin
import RoleSelection from './RoleSelection.jsx'; // ✅ Import RoleSelection (home page)

const App = () => {
  return (
    <Routes>
      {/* Home page: choose User or Doctor */}
      <Route path="/" element={<RoleSelection />} />

      {/* User routes */}
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/logout" element={<Logout />} />
      <Route path="/home" element={<Home />} />

      {/* Doctor routes */}
      <Route path="/doctor/login" element={<DoctorLogin />} />
      <Route path="/doctor/home" element={<Home />} /> {/* or a DoctorHome page if you create one */}

      {/* Fallback: redirect unknown routes to role selection */}
      <Route path="*" element={<RoleSelection />} />
    </Routes>
  );
};

export default App;