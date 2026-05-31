// import React from "react"
// import { motion } from "framer-motion"
// import { Sparkles } from "lucide-react"

// const Header = () => {
//   return (
//     <header className="relative overflow-hidden border-b border-white/10 bg-[#07070A] text-white">
//       <div className="pointer-events-none absolute inset-0">
//         <div className="absolute inset-0 bg-gradient-to-b from-[#08080B] via-[#0A0A10] to-[#07070A]" />
//         <div className="absolute inset-0 opacity-[0.12] bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.12)_1px,transparent_0)] [background-size:26px_26px]" />
//         <div className="absolute -left-10 top-[-40px] h-40 w-40 rounded-full bg-red-500/16 blur-3xl" />
//         <div className="absolute right-[-30px] top-[-20px] h-44 w-44 rounded-full bg-rose-500/14 blur-3xl" />
//         <div className="absolute left-1/3 top-0 h-28 w-28 rounded-full bg-white/8 blur-3xl" />
//       </div>

//       <div className="relative z-10 mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
//         <motion.div
//           initial={{ opacity: 0, y: -12 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.45, ease: "easeOut" }}
//           className="flex min-h-[82px] items-center justify-between"
//         >
//           <div className="flex items-center gap-4">
//             <motion.div
//               whileHover={{ y: -2, scale: 1.02 }}
//               transition={{ duration: 0.2 }}
//               className="group relative"
//             >
//               <div className="absolute -inset-3 rounded-[28px] bg-red-500/10 blur-2xl transition duration-300 group-hover:bg-red-500/15" />
//               <div className="relative flex h-[58px] items-center justify-center rounded-[22px] border border-white/10 bg-white/5 px-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
//                 <span className="bg-gradient-to-r from-white via-rose-100 to-red-200 bg-clip-text text-xl font-semibold tracking-[0.38em] text-transparent sm:text-2xl">
//                   LOGO
//                 </span>
//               </div>
//             </motion.div>
//           </div>

//           <div className="hidden items-center gap-2 rounded-full border border-red-400/20 bg-red-500/10 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-rose-100 md:inline-flex">
//             <Sparkles className="h-3.5 w-3.5" />
//             Premium Travel Experience
//           </div>
//         </motion.div>
//       </div>
//     </header>
//   )
// }

// export default Header

// import React from "react"
// import { motion } from "framer-motion"
// import { Sparkles, Gem, Crown } from "lucide-react"

// const Header = () => {
//   return (
//     <header className="sticky top-0 z-50 relative overflow-hidden border-b border-white/10 bg-white/5 text-white backdrop-blur-2xl">
//       <div className="pointer-events-none absolute inset-0">
//         <div className="absolute inset-0 bg-gradient-to-b from-[#08080B] via-[#0A0A10] to-[#07070A]" />
//         <div className="absolute inset-0 opacity-[0.12] bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.12)_1px,transparent_0)] [background-size:26px_26px]" />
//         <div className="absolute -top-24 left-1/2 h-[220px] w-[520px] -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
//         <div className="absolute -left-10 top-[-40px] h-44 w-44 rounded-full bg-[#C0C0C0]/14 blur-3xl" />
//         <div className="absolute right-[-30px] top-[-20px] h-52 w-52 rounded-full bg-[#D4AF37]/14 blur-3xl" />
//       </div>

//       <div className="relative z-10 mx-auto max-w-7xl px-4">
//         <motion.div
//           initial={{ opacity: 0, y: -12 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.45, ease: "easeOut" }}
//           className="flex min-h-[84px] items-center justify-between gap-4"
//         >
//           <div className="flex min-w-0 items-center gap-3">
//             <motion.div
//               whileHover={{ y: -2, scale: 1.02 }}
//               transition={{ duration: 0.2 }}
//               className="group relative shrink-0"
//             >
//               <div className="absolute -inset-3 rounded-[28px] bg-[#D4AF37]/12 blur-2xl transition duration-300 group-hover:bg-[#D4AF37]/18" />
//               <div className="relative flex h-[56px] w-[56px] items-center justify-center rounded-[22px] border border-white/10 bg-white/5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
//                 <Gem className="h-6 w-6 text-white" />
//               </div>
//             </motion.div>

//             <div className="min-w-0">
//               <div className="flex flex-wrap items-center gap-2">
//                 <span className="bg-gradient-to-r from-white via-[#f3e6b2] to-[#D4AF37] bg-clip-text text-lg font-semibold tracking-[0.28em] text-transparent sm:text-xl">
//                   LOGO
//                 </span>

//                 <span className="hidden rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white/65 sm:inline-flex">
//                   Travel Brand
//                 </span>
//               </div>

//               <div className="mt-1 text-xs text-white/50">
//                 Premium journeys • curated experiences
//               </div>
//             </div>
//           </div>

//           <div className="hidden items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/12 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#f5e6a8] md:inline-flex">
//             <Sparkles className="h-3.5 w-3.5" />
//             Premium Travel Experience
//           </div>

//           <div className="inline-flex items-center gap-2 md:hidden">
//             <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white/85">
//               <Crown className="h-4.5 w-4.5 text-[#f5e6a8]" />
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </header>
//   )
// }

// export default Header

import React, { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Gem, UserRound, UserPlus, LogOut, CheckCircle2 } from "lucide-react"
import { useLocation, useNavigate } from "react-router-dom"
import api from "../../api/api"
import { useAuth } from "../../context/AuthContext"

const Header = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const { isAuthenticated, role, name, clearAuth } = useAuth()

  const [highlightAuth, setHighlightAuth] = useState(false)
  const [logoutLoading, setLogoutLoading] = useState(false)

  const isClientLoggedIn = isAuthenticated && role === "client"

  useEffect(() => {
    if (location.state?.highlightAuth) {
      setHighlightAuth(true)

      const timer = setTimeout(() => {
        setHighlightAuth(false)
      }, 2800)

      return () => clearTimeout(timer)
    }
  }, [location.state])

  useEffect(() => {
    const handleHighlight = () => {
      setHighlightAuth(true)

      setTimeout(() => {
        setHighlightAuth(false)
      }, 2800)
    }

    window.addEventListener("highlight-auth-buttons", handleHighlight)

    return () => {
      window.removeEventListener("highlight-auth-buttons", handleHighlight)
    }
  }, [])

  const handleLogout = async () => {
    try {
      setLogoutLoading(true)
      await api.post("/public/logout")
      clearAuth()
      navigate("/", { replace: true })
    } catch (error) {
      console.log(error)
      clearAuth()
      navigate("/", { replace: true })
    } finally {
      setLogoutLoading(false)
    }
  }

  const authHighlightClass = highlightAuth
    ? "ring-2 ring-[#92a7ff] ring-offset-2 ring-offset-[#030305] shadow-[0_0_34px_rgba(146,167,255,0.45)]"
    : ""

  return (
    <header className="sticky top-0 z-50 overflow-hidden border-b border-white/8 bg-[#030305]/88 text-white shadow-[0_18px_60px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-40%,rgba(35,55,160,0.38),transparent_45%),linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.015))]" />
        <div className="absolute inset-0 opacity-[0.08] bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.18)_1px,transparent_0)] [background-size:26px_26px]" />
        <motion.div
          animate={{
            x: ["-20%", "20%", "-20%"],
            opacity: [0.05, 0.13, 0.05],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-y-0 left-0 w-[58%] skew-x-[-12deg] bg-gradient-to-r from-transparent via-[#3454ff]/20 to-transparent blur-2xl"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1780px] px-4 sm:px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -12, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="flex min-h-[72px] items-center justify-between gap-4 sm:min-h-[78px]"
        >
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex min-w-0 items-center gap-3 text-left"
          >
            <motion.div
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="relative flex h-[48px] w-[48px] shrink-0 items-center justify-center overflow-hidden rounded-[16px] border border-white/10 bg-[linear-gradient(145deg,#111c66,#081039_58%,#050816)] shadow-[0_18px_45px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.08)] sm:h-[52px] sm:w-[52px]"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(82,104,255,0.35),transparent_38%)]" />
              <Gem className="relative h-5 w-5 text-white sm:h-6 sm:w-6" />
            </motion.div>

            <div className="min-w-0">
              <div className="text-lg font-black uppercase tracking-[0.26em] text-white sm:text-xl">
                LOGO
              </div>
              <div className="mt-0.5 hidden text-xs text-white/45 sm:block">
                Premium journeys • curated experiences
              </div>
            </div>
          </button>

          {isClientLoggedIn ? (
            <>
              <div className="hidden items-center gap-2 sm:flex">
                <div className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-5 text-sm font-semibold text-white/78 shadow-[0_14px_38px_rgba(0,0,0,0.24)] backdrop-blur-2xl">
                  <CheckCircle2 className="h-4 w-4 text-[#92a7ff]" />
                  {name ? name : "Client"}
                </div>

                <motion.button
                  type="button"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleLogout}
                  disabled={logoutLoading}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-black text-black shadow-[0_16px_42px_rgba(255,255,255,0.14)] transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <LogOut className="h-4 w-4" />
                  {logoutLoading ? "Logging out..." : "Logout"}
                </motion.button>
              </div>

              <div className="flex items-center gap-2 sm:hidden">
                <div className="inline-flex h-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.055] px-4 text-xs font-semibold text-white/78 shadow-[0_14px_38px_rgba(0,0,0,0.24)] backdrop-blur-2xl">
                  Client
                </div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={handleLogout}
                  disabled={logoutLoading}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-[0_14px_38px_rgba(0,0,0,0.24)] disabled:opacity-60"
                >
                  <LogOut className="h-4 w-4" />
                </motion.button>
              </div>
            </>
          ) : (
            <>
              <div className="hidden items-center gap-2 sm:flex">
                <motion.button
                  type="button"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate("/login")}
                  className={`inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-5 text-sm font-semibold text-white/78 shadow-[0_14px_38px_rgba(0,0,0,0.24)] backdrop-blur-2xl transition hover:bg-white/[0.09] hover:text-white ${authHighlightClass}`}
                >
                  <UserRound className="h-4 w-4" />
                  Login
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate("/signup")}
                  className={`inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-black text-black shadow-[0_16px_42px_rgba(255,255,255,0.14)] transition hover:scale-[1.02] ${authHighlightClass}`}
                >
                  <UserPlus className="h-4 w-4" />
                  Sign Up
                </motion.button>
              </div>

              <div className="flex items-center gap-2 sm:hidden">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => navigate("/login")}
                  className={`inline-flex h-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.055] px-4 text-xs font-semibold text-white/78 shadow-[0_14px_38px_rgba(0,0,0,0.24)] backdrop-blur-2xl ${authHighlightClass}`}
                >
                  Login
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => navigate("/signup")}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-[0_14px_38px_rgba(0,0,0,0.24)] ${authHighlightClass}`}
                >
                  <UserPlus className="h-4 w-4" />
                </motion.button>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </header>
  )
}

export default Header