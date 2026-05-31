import React from "react"
import { Navigate, useLocation } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

const ProtectedClientRoute = ({ children }) => {
  const location = useLocation()
  const { isAuthenticated, role, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#030305] text-white">
        Loading...
      </div>
    )
  }

  if (!isAuthenticated || role !== "client") {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location.pathname,
          highlightAuth: true,
        }}
      />
    )
  }

  return children
}

export default ProtectedClientRoute