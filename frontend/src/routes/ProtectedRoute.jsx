import React from "react"
import { Navigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, role, loading } = useAuth()

  if (loading) {
    return <h2>Loading...</h2>
  }

  if (!isAuthenticated) {
    return <Navigate to="/adminLogin" replace />
  }

  if (!allowedRoles.includes(role)) {
    return <Navigate to="/adminLogin" replace />
  }

  return children
}

export default ProtectedRoute