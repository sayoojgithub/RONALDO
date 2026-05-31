// import { createContext, useContext, useEffect, useState } from "react"
// import api from "../api/api"

// const AuthContext = createContext()

// export const AuthProvider = ({ children }) => {
//   const [userId, setUserId] = useState(null)
//   const [role, setRole] = useState(null)
//   const [isAuthenticated, setIsAuthenticated] = useState(false)
//   const [loading, setLoading] = useState(true)

//   const getMe = async () => {
//     try {
//       const res = await api.get("/getMe")

//       if (res.data.success) {
//         setUserId(res.data.data._id)
//         setRole(res.data.data.role)
//         setIsAuthenticated(true)
//       }
//     } catch (error) {
//       setUserId(null)
//       setRole(null)
//       setIsAuthenticated(false)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const clearAuth = () => {
//     setUserId(null)
//     setRole(null)
//     setIsAuthenticated(false)
//   }

//   useEffect(() => {
//     getMe()
//   }, [])

//   return (
//     <AuthContext.Provider
//       value={{
//         userId,
//         role,
//         isAuthenticated,
//         loading,
//         getMe,
//         clearAuth,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   )
// }

// export const useAuth = () => useContext(AuthContext)


import { createContext, useContext, useEffect, useState } from "react"
import api from "../api/api"

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [userId, setUserId] = useState(null)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [role, setRole] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  const getMe = async () => {
    try {
      setLoading(true)
      const res = await api.get("/getMe")

      if (res.data.success) {
        const user = res.data.data

        setUserId(user._id)
        setName(user.name || "")
        setEmail(user.email || "")
        setPhone(user.phone || "")
        setRole(user.role)
        setIsAuthenticated(true)
      }
    } catch (error) {
      setUserId(null)
      setName("")
      setEmail("")
      setPhone("")
      setRole(null)
      setIsAuthenticated(false)
    } finally {
      setLoading(false)
    }
  }

  const clearAuth = () => {
    setUserId(null)
    setName("")
    setEmail("")
    setPhone("")
    setRole(null)
    setIsAuthenticated(false)
  }

  useEffect(() => {
    getMe()
  }, [])

  return (
    <AuthContext.Provider
      value={{
        userId,
        name,
        email,
        phone,
        role,
        isAuthenticated,
        loading,
        getMe,
        clearAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)