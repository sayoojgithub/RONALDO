import React from "react";
import Home from "../pages/Home";
import CompleteDetailPage from "../pages/CompleteDetailPage";
import InquiryPage from "../pages/InquiryPage";
import AuthPage from "../pages/AuthPage"
import PromotionPage from "../pages/PromotionPage";
import AboutUsPage from "../pages/AboutUsPage";
import ReelPlayerPage from "../pages/ReelPlayerPage"
// import AdminLogin from "../pages/AdminLogin"
import AdminLogin from "../pages/admin/AdminLogin";
import AdminDashboard from "../pages/admin/AdminDashboard";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import ProtectedClientRoute from "./ProtectedClientRoute"

const Routers = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />
      <Route path="/login" element={<AuthPage />} />
      <Route path="/signup" element={<AuthPage />} />
      <Route path="/promotion" element={<PromotionPage />} />
      <Route path="/aboutus" element={<AboutUsPage />} />
      <Route path="/reels/:id" element={<ReelPlayerPage />} />
      <Route
        path="/complete-detail/:id"
        element={
          <ProtectedClientRoute>
            <CompleteDetailPage />
          </ProtectedClientRoute>
        }
      />
      <Route path="/inquiry" element={<InquiryPage />} />
      <Route path="/adminLogin" element={<AdminLogin />} />
      <Route
        path="/adminDashboard"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default Routers;
