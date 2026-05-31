import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ShieldCheck,
  Mail,
  Lock,
  Sparkles,
  CheckCircle2,
  Eye,
  EyeOff,
} from "lucide-react"
import api from "../../api/api"
import { useAuth } from "../../context/AuthContext"
import { useNavigate } from "react-router-dom"

const AdminLogin = () => {
  const navigate = useNavigate()
  const { getMe } = useAuth()

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  })

  const [loginMessage, setLoginMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [successPopup, setSuccessPopup] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    })
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setLoginMessage("")

    try {
      const res = await api.post("/admin/login", loginData)

      if (res.data.success) {
        await getMe()
        setLoginMessage(res.data.message)
        setLoginData({ email: "", password: "" })
        setSuccessPopup(true)

        setTimeout(() => {
          navigate("/adminDashboard")
        }, 2200)
      }
    } catch (error) {
      setLoginMessage(error.response?.data?.message || "Admin login failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#07070A] text-white">
      {/* Premium background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#07070A] via-[#0B0B12] to-[#07070A]" />
        <div className="absolute inset-0 opacity-[0.14] bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.12)_1px,transparent_0)] [background-size:26px_26px]" />
        <div className="absolute inset-0 opacity-[0.10] bg-[conic-gradient(from_220deg_at_50%_50%,rgba(255,255,255,0.0),rgba(255,255,255,0.08),rgba(255,255,255,0.0))]" />
        <div className="absolute inset-0 opacity-[0.10] bg-[radial-gradient(closest-side_at_50%_20%,rgba(255,255,255,0.12),transparent_62%)]" />

        {/* Vibrant premium bubbles */}
        <div className="absolute -top-20 left-[-70px] h-72 w-72 rounded-full bg-red-500/20 blur-3xl" />
        <div className="absolute top-[10%] right-[-80px] h-80 w-80 rounded-full bg-rose-500/18 blur-3xl" />
        <div className="absolute bottom-[8%] left-[8%] h-64 w-64 rounded-full bg-red-400/14 blur-3xl" />
        <div className="absolute bottom-[-80px] right-[10%] h-96 w-96 rounded-full bg-white/8 blur-3xl" />
        <div className="absolute left-1/2 top-1/3 h-48 w-48 -translate-x-1/2 rounded-full bg-rose-400/12 blur-3xl" />
      </div>

      {/* Success popup */}
      <AnimatePresence>
        {successPopup && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(8px)" }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 px-4"
          >
            <motion.div
              initial={{ scale: 0.82, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="relative w-full max-w-md overflow-hidden rounded-[30px] border border-red-400/25 bg-white/10 p-8 text-center shadow-[0_25px_120px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
            >
              <div className="absolute -top-16 left-1/2 h-36 w-36 -translate-x-1/2 rounded-full bg-red-500/20 blur-3xl" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.16),transparent_55%)]" />

              {/* Popper particles */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {[...Array(16)].map((_, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.5, x: 0, y: 0 }}
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0.5, 1, 0.6],
                      x: `${(i % 4) * 38 - 55}px`,
                      y: `${Math.floor(i / 4) * 36 - 70}px`,
                    }}
                    transition={{
                      duration: 1.2,
                      delay: i * 0.03,
                      repeat: Infinity,
                      repeatDelay: 0.8,
                    }}
                    className={`absolute left-1/2 top-1/2 h-2.5 w-2.5 rounded-full ${
                      i % 3 === 0
                        ? "bg-red-400"
                        : i % 3 === 1
                        ? "bg-white"
                        : "bg-rose-300"
                    }`}
                  />
                ))}
              </div>

              <div className="relative mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-red-400/30 bg-red-500/12">
                <CheckCircle2 className="h-10 w-10 text-rose-200" />
              </div>

              <h2 className="text-2xl font-semibold tracking-wide text-white">
                Login Successful
              </h2>
              <p className="mt-2 text-sm text-white/70">
                Welcome back. Preparing your dashboard...
              </p>

              <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-red-500 via-rose-400 to-white"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="w-full max-w-md overflow-hidden rounded-[32px] border border-white/10 bg-white/5 shadow-[0_30px_120px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
        >
          <div className="relative p-6 sm:p-8">
            <div className="absolute -left-16 top-8 h-40 w-40 rounded-full bg-red-500/14 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-48 w-48 rounded-full bg-rose-400/10 blur-3xl" />

            <div className="relative">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-[22px] border border-red-400/25 bg-red-500/10">
                <ShieldCheck className="h-8 w-8 text-white" />
              </div>

              <div className="text-center">
                <div className="inline-flex items-center gap-2 rounded-full border border-red-400/25 bg-red-500/10 px-4 py-1.5 text-xs font-medium text-rose-200">
                  <Sparkles className="h-4 w-4" />
                   Admin Access
                </div>

                <h1 className="mt-5 text-3xl font-semibold tracking-wide text-white">
                  Admin Login
                </h1>
                <p className="mt-2 text-sm leading-6 text-white/60">
                  Sign in securely to manage your digital operations dashboard.
                </p>
              </div>

              <form onSubmit={handleLogin} className="mt-8 space-y-4">
                <InputField
                  icon={<Mail className="h-4 w-4" />}
                  type="email"
                  name="email"
                  placeholder="Enter admin email"
                  value={loginData.email}
                  onChange={handleLoginChange}
                />

                <PasswordField
                  icon={<Lock className="h-4 w-4" />}
                  name="password"
                  placeholder="Enter admin password"
                  value={loginData.password}
                  onChange={handleLoginChange}
                  showPassword={showPassword}
                  setShowPassword={setShowPassword}
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-2xl border border-red-400/30 bg-red-500/12 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-500/18 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Processing..." : "Login Admin"}
                </button>
              </form>

              {loginMessage && (
                <div
                  className={`mt-4 rounded-2xl border px-4 py-3 text-sm ${
                    loginMessage.toLowerCase().includes("successful")
                      ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-200"
                      : "border-rose-400/20 bg-rose-400/10 text-rose-200"
                  }`}
                >
                  {loginMessage}
                </div>
              )}

              {/* <div className="mt-6 rounded-[24px] border border-white/10 bg-white/5 p-4 text-center backdrop-blur-xl">
                <p className="text-xs leading-6 text-white/50">
                  Premium responsive admin experience with smooth motion,
                  glass layers, vibrant depth, and modern access flow.
                </p>
              </div> */}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

const InputField = ({
  icon,
  type,
  name,
  placeholder,
  value,
  onChange,
}) => {
  return (
    <div className="group relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-white/45 transition group-focus-within:text-rose-200">
        {icon}
      </div>

      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required
        className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-red-400/40 focus:bg-white/10"
      />

      <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-red-500/10 opacity-0 blur-xl transition-opacity group-focus-within:opacity-100" />
    </div>
  )
}

const PasswordField = ({
  icon,
  name,
  placeholder,
  value,
  onChange,
  showPassword,
  setShowPassword,
}) => {
  return (
    <div className="group relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-white/45 transition group-focus-within:text-rose-200">
        {icon}
      </div>

      <input
        type={showPassword ? "text" : "password"}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required
        className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-11 pr-12 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-red-400/40 focus:bg-white/10"
      />

      <button
        type="button"
        onClick={() => setShowPassword((prev) => !prev)}
        className="absolute inset-y-0 right-0 flex items-center pr-4 text-white/45 transition hover:text-white"
      >
        {showPassword ? (
          <EyeOff className="h-4.5 w-4.5" />
        ) : (
          <Eye className="h-4.5 w-4.5" />
        )}
      </button>

      <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-red-500/10 opacity-0 blur-xl transition-opacity group-focus-within:opacity-100" />
    </div>
  )
}

export default AdminLogin