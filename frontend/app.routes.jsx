import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./features/auths/pages/login.jsx";
import Register from "./features/auths/pages/register.jsx";
import Home from "./features/inteview/pages/home.jsx";
import Interview from "./features/inteview/pages/interview.jsx";

const Approutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/home" element={<Home />} />
      <Route path="/interview/:interviewId" element={<Interview />} />
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
};

export default Approutes;
