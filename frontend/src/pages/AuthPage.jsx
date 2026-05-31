// import React, { useMemo, useState } from "react"
// import { motion, AnimatePresence } from "framer-motion"
// import { useLocation, useNavigate } from "react-router-dom"
// import {
//   ArrowLeft,
//   Mail,
//   Phone,
//   UserRound,
//   UserPlus,
//   LogIn,
//   CheckCircle2,
// } from "lucide-react"
// import api from "../api/api"
// import { useAuth } from "../context/AuthContext"

// const easeOutExpo = [0.16, 1, 0.3, 1]

// const AuthPage = () => {
//   const navigate = useNavigate()
//   const location = useLocation()
//   const { getMe } = useAuth()

//   const isSignup = location.pathname === "/signup"

//   const [signupData, setSignupData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//   })

//   const [loginData, setLoginData] = useState({
//     emailOrPhone: "",
//   })

//   const [message, setMessage] = useState("")
//   const [loading, setLoading] = useState(false)
//   const [successPopup, setSuccessPopup] = useState(false)

//   const title = useMemo(() => {
//     return isSignup ? "Sign Up" : "Login to continue"
//   }, [isSignup])

//   const subtitle = useMemo(() => {
//     return isSignup
//       ? "Sign up to unlock full activity details and sponsorship opportunities."
//       : "Enter your email or phone number to explore."
//   }, [isSignup])

//   const handleSignupChange = (e) => {
//     setSignupData((prev) => ({
//       ...prev,
//       [e.target.name]: e.target.value,
//     }))
//   }

//   const handleLoginChange = (e) => {
//     setLoginData((prev) => ({
//       ...prev,
//       [e.target.name]: e.target.value,
//     }))
//   }

//   const handleSignup = async (e) => {
//     e.preventDefault()
//     setLoading(true)
//     setMessage("")

//     try {
//       const res = await api.post("/public/signup", signupData)

//       if (res.data.success) {
//         await getMe()
//         setSuccessPopup(true)

//         setTimeout(() => {
//           navigate("/", { replace: true })
//         }, 1200)
//       }
//     } catch (error) {
//       setMessage(error.response?.data?.message || "Signup failed")
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleLogin = async (e) => {
//     e.preventDefault()
//     setLoading(true)
//     setMessage("")

//     try {
//       const res = await api.post("/public/login", loginData)

//       if (res.data.success) {
//         await getMe()
//         setSuccessPopup(true)

//         setTimeout(() => {
//           navigate("/", { replace: true })
//         }, 1200)
//       }
//     } catch (error) {
//       setMessage(error.response?.data?.message || "Login failed")
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="relative min-h-screen overflow-hidden bg-[#030305] text-white selection:bg-[#1234ff]/30 selection:text-white">
//       <PageBackground />

//       <AnimatePresence>
//         {successPopup && (
//           <motion.div
//             initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
//             animate={{ opacity: 1, backdropFilter: "blur(8px)" }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 px-4"
//           >
//             <motion.div
//               initial={{ opacity: 0, y: 24, scale: 0.92, filter: "blur(12px)" }}
//               animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
//               exit={{ opacity: 0, y: 14, scale: 0.96 }}
//               transition={{ duration: 0.45, ease: easeOutExpo }}
//               className="w-full max-w-md rounded-[24px] border border-white/10 bg-white/[0.06] p-8 text-center shadow-[0_34px_110px_rgba(0,0,0,0.55)] backdrop-blur-2xl"
//             >
//               <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-black">
//                 <CheckCircle2 className="h-8 w-8" />
//               </div>

//               <h2 className="mt-5 text-2xl font-black tracking-[-0.04em]">
//                 {isSignup ? "Signup Successful" : "Login Successful"}
//               </h2>

//               <p className="mt-2 text-sm text-white/58">
//                 Returning to home page...
//               </p>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1780px] items-center justify-center px-4 py-8 sm:px-5 lg:px-8">
//         <motion.div
//           initial={{ opacity: 0, y: 26, scale: 0.975, filter: "blur(12px)" }}
//           animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
//           transition={{ duration: 0.65, ease: easeOutExpo }}
//           className="relative w-full max-w-[540px] overflow-hidden rounded-[26px] border border-white/8 bg-white/[0.045] p-5 shadow-[0_34px_120px_rgba(0,0,0,0.52),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:p-8 lg:p-10"
//         >
//           <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(82,104,255,0.20),transparent_42%),linear-gradient(145deg,rgba(255,255,255,0.045),transparent_46%)]" />

//           <motion.div
//             aria-hidden="true"
//             animate={{ x: ["-140%", "140%"] }}
//             transition={{
//               duration: 5.8,
//               repeat: Infinity,
//               ease: "easeInOut",
//               repeatDelay: 3.4,
//             }}
//             className="pointer-events-none absolute inset-y-0 left-0 w-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/8 to-transparent blur-xl"
//           />

//           <div className="relative">
//             <button
//               onClick={() => navigate("/")}
//               className="mb-6 inline-flex h-11 items-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-4 text-sm font-semibold text-white/72 transition hover:bg-white/[0.09] hover:text-white"
//             >
//               <ArrowLeft className="h-4 w-4" />
//               Home
//             </button>

//             <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.18em] text-white/58">
//               {isSignup ? (
//                 <UserPlus className="h-3.5 w-3.5 text-[#92a7ff]" />
//               ) : (
//                 <LogIn className="h-3.5 w-3.5 text-[#92a7ff]" />
//               )}
//               {isSignup ? "Client Signup" : "Client Login"}
//             </div>

//             <h2 className="mt-4 text-3xl font-black leading-tight tracking-[-0.055em] text-white sm:text-4xl lg:text-5xl">
//               {title}
//             </h2>

//             <p className="mt-3 text-sm leading-7 text-white/58 sm:text-base">
//               {subtitle}
//             </p>

//             <form
//               onSubmit={isSignup ? handleSignup : handleLogin}
//               className="mt-7 space-y-4"
//             >
//               {isSignup ? (
//                 <>
//                   <InputField
//                     icon={<UserRound className="h-4 w-4" />}
//                     type="text"
//                     name="name"
//                     placeholder="Enter your name"
//                     value={signupData.name}
//                     onChange={handleSignupChange}
//                   />

//                   <InputField
//                     icon={<Mail className="h-4 w-4" />}
//                     type="email"
//                     name="email"
//                     placeholder="Enter your email"
//                     value={signupData.email}
//                     onChange={handleSignupChange}
//                   />

//                   <InputField
//                     icon={<Phone className="h-4 w-4" />}
//                     type="tel"
//                     name="phone"
//                     placeholder="Enter your phone number"
//                     value={signupData.phone}
//                     onChange={handleSignupChange}
//                   />
//                 </>
//               ) : (
//                 <InputField
//                   icon={<Mail className="h-4 w-4" />}
//                   type="text"
//                   name="emailOrPhone"
//                   placeholder="Enter email or phone number"
//                   value={loginData.emailOrPhone}
//                   onChange={handleLoginChange}
//                 />
//               )}

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-black text-black shadow-[0_16px_42px_rgba(255,255,255,0.12)] transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
//               >
//                 {loading
//                   ? "Processing..."
//                   : isSignup
//                   ? "Create Account"
//                   : "Login"}
//               </button>
//             </form>

//             {message && (
//               <div className="mt-4 rounded-[18px] border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
//                 {message}
//               </div>
//             )}

//             <div className="mt-6 rounded-[20px] border border-white/8 bg-white/[0.04] p-4 text-center">
//               <p className="text-sm text-white/52">
//                 {isSignup ? "Already have an account?" : "New to this platform?"}
//               </p>

//               <button
//                 type="button"
//                 onClick={() => navigate(isSignup ? "/login" : "/signup")}
//                 className="mt-2 text-sm font-black text-white underline underline-offset-4 transition hover:text-[#92a7ff]"
//               >
//                 {isSignup ? "Login here" : "Create account"}
//               </button>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </div>
//   )
// }

// const InputField = ({ icon, type, name, placeholder, value, onChange }) => {
//   return (
//     <div className="group relative">
//       <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-white/42 transition group-focus-within:text-[#92a7ff]">
//         {icon}
//       </div>

//       <input
//         type={type}
//         name={name}
//         placeholder={placeholder}
//         value={value}
//         onChange={onChange}
//         required
//         className="h-12 w-full rounded-[18px] border border-white/10 bg-white/[0.055] pl-11 pr-4 text-sm font-medium text-white outline-none transition placeholder:text-white/34 focus:border-[#92a7ff]/45 focus:bg-white/[0.085] focus:shadow-[0_0_0_4px_rgba(90,110,255,0.10)]"
//       />
//     </div>
//   )
// }

// const PageBackground = () => {
//   return (
//     <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
//       <div className="absolute inset-0 bg-[#030305]" />
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(30,48,142,0.38),transparent_36%),radial-gradient(circle_at_90%_20%,rgba(20,33,92,0.28),transparent_32%),radial-gradient(circle_at_0%_55%,rgba(24,36,96,0.26),transparent_35%)]" />
//       <motion.div
//         animate={{
//           x: ["-18%", "18%", "-18%"],
//           opacity: [0.05, 0.14, 0.05],
//         }}
//         transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
//         className="absolute inset-y-0 left-0 w-[58%] skew-x-[-12deg] bg-gradient-to-r from-transparent via-[#3454ff]/20 to-transparent blur-2xl"
//       />
//       <div className="absolute inset-0 opacity-[0.08] bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.18)_1px,transparent_0)] [background-size:28px_28px]" />
//     </div>
//   )
// }

// export default AuthPage


import React, { useMemo, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useLocation, useNavigate } from "react-router-dom"
import {
  ArrowLeft,
  Mail,
  Phone,
  UserRound,
  UserPlus,
  LogIn,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react"
import api from "../api/api"
import { useAuth } from "../context/AuthContext"

const easeOutExpo = [0.16, 1, 0.3, 1]

const AuthPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { getMe } = useAuth()

  const isSignup = location.pathname === "/signup"

  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    phone: "",
  })

  const [loginData, setLoginData] = useState({
    emailOrPhone: "",
  })

  const [otpData, setOtpData] = useState({
    email: "",
    otp: "",
  })

  const [otpStep, setOtpStep] = useState(false)
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [successPopup, setSuccessPopup] = useState(false)

  const title = useMemo(() => {
    if (otpStep) return "Verify OTP"
    return isSignup ? "Sign Up" : "Login to continue"
  }, [isSignup, otpStep])

  const subtitle = useMemo(() => {
    if (otpStep) {
      return "Enter the OTP sent to your email to activate your account."
    }

    return isSignup
      ? "Create your client account to view complete details and connect with us."
      : "Enter your email or phone number to continue."
  }, [isSignup, otpStep])

  const handleSignupChange = (e) => {
    setSignupData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleLoginChange = (e) => {
    setLoginData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleOtpChange = (e) => {
    setOtpData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSignup = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage("")

    try {
      const res = await api.post("/public/signup", signupData)

      if (res.data.success) {
        setOtpStep(true)
        setOtpData({
          email: res.data.data?.email || signupData.email,
          otp: "",
        })
        setMessage(res.data.message || "OTP sent to your email")
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Signup failed")
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOtp = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage("")

    try {
      const res = await api.post("/public/verify-otp", otpData)

      if (res.data.success) {
        await getMe()
        setSuccessPopup(true)

        setTimeout(() => {
          navigate("/", { replace: true })
        }, 1200)
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "OTP verification failed")
    } finally {
      setLoading(false)
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage("")

    try {
      const res = await api.post("/public/login", loginData)

      if (res.data.success) {
        await getMe()
        setSuccessPopup(true)

        setTimeout(() => {
          navigate("/", { replace: true })
        }, 1200)
      }
    } catch (error) {
      const data = error.response?.data

      if (data?.requiresOtp && data?.data?.email) {
        setOtpStep(true)
        setOtpData({
          email: data.data.email,
          otp: "",
        })
        setMessage("Please enter the OTP sent during signup to activate your account")
      } else {
        setMessage(data?.message || "Login failed")
      }
    } finally {
      setLoading(false)
    }
  }

  const handleSwitchMode = () => {
    setMessage("")
    setOtpStep(false)
    setOtpData({
      email: "",
      otp: "",
    })

    navigate(isSignup ? "/login" : "/signup")
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030305] text-white selection:bg-[#1234ff]/30 selection:text-white">
      <PageBackground />

      <AnimatePresence>
        {successPopup && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(8px)" }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 px-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.92, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: 14, scale: 0.96 }}
              transition={{ duration: 0.45, ease: easeOutExpo }}
              className="w-full max-w-md rounded-[24px] border border-white/10 bg-white/[0.06] p-8 text-center shadow-[0_34px_110px_rgba(0,0,0,0.55)] backdrop-blur-2xl"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-black">
                <CheckCircle2 className="h-8 w-8" />
              </div>

              <h2 className="mt-5 text-2xl font-black tracking-[-0.04em]">
                {otpStep || isSignup ? "Account Verified" : "Login Successful"}
              </h2>

              <p className="mt-2 text-sm text-white/58">
                Returning to home page...
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1780px] items-center justify-center px-4 py-5 sm:px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.975, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.65, ease: easeOutExpo }}
          className="relative w-full max-w-[500px] overflow-hidden rounded-[24px] border border-white/8 bg-white/[0.045] p-4 shadow-[0_34px_120px_rgba(0,0,0,0.52),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:p-6 lg:p-7"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(82,104,255,0.20),transparent_42%),linear-gradient(145deg,rgba(255,255,255,0.045),transparent_46%)]" />

          <motion.div
            aria-hidden="true"
            animate={{ x: ["-140%", "140%"] }}
            transition={{
              duration: 5.8,
              repeat: Infinity,
              ease: "easeInOut",
              repeatDelay: 3.4,
            }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/8 to-transparent blur-xl"
          />

          <div className="relative">
            <button
              onClick={() => navigate("/")}
              className="mb-4 inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-4 text-sm font-semibold text-white/72 transition hover:bg-white/[0.09] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Home
            </button>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.18em] text-white/58">
              {otpStep ? (
                <ShieldCheck className="h-3.5 w-3.5 text-[#92a7ff]" />
              ) : isSignup ? (
                <UserPlus className="h-3.5 w-3.5 text-[#92a7ff]" />
              ) : (
                <LogIn className="h-3.5 w-3.5 text-[#92a7ff]" />
              )}
              {otpStep ? "OTP Verification" : isSignup ? "Client Signup" : "Client Login"}
            </div>

            <h2 className="mt-3 text-3xl font-black leading-tight tracking-[-0.055em] text-white sm:text-4xl">
              {title}
            </h2>

            <p className="mt-2 text-sm leading-6 text-white/58">
              {subtitle}
            </p>

            {otpStep ? (
              <form onSubmit={handleVerifyOtp} className="mt-5 space-y-3">
                <InputField
                  icon={<Mail className="h-4 w-4" />}
                  type="email"
                  name="email"
                  placeholder="Email address"
                  value={otpData.email}
                  onChange={handleOtpChange}
                  readOnly
                />

                <InputField
                  icon={<ShieldCheck className="h-4 w-4" />}
                  type="text"
                  name="otp"
                  placeholder="Enter OTP"
                  value={otpData.otp}
                  onChange={handleOtpChange}
                  maxLength={6}
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-black text-black shadow-[0_16px_42px_rgba(255,255,255,0.12)] transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Verifying..." : "Verify OTP"}
                </button>
              </form>
            ) : (
              <form
                onSubmit={isSignup ? handleSignup : handleLogin}
                className="mt-5 space-y-3"
              >
                {isSignup ? (
                  <>
                    <InputField
                      icon={<UserRound className="h-4 w-4" />}
                      type="text"
                      name="name"
                      placeholder="Enter your name"
                      value={signupData.name}
                      onChange={handleSignupChange}
                    />

                    <InputField
                      icon={<Mail className="h-4 w-4" />}
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={signupData.email}
                      onChange={handleSignupChange}
                    />

                    <InputField
                      icon={<Phone className="h-4 w-4" />}
                      type="tel"
                      name="phone"
                      placeholder="Enter your phone number"
                      value={signupData.phone}
                      onChange={handleSignupChange}
                    />
                  </>
                ) : (
                  <InputField
                    icon={<Mail className="h-4 w-4" />}
                    type="text"
                    name="emailOrPhone"
                    placeholder="Enter email or phone number"
                    value={loginData.emailOrPhone}
                    onChange={handleLoginChange}
                  />
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-black text-black shadow-[0_16px_42px_rgba(255,255,255,0.12)] transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading
                    ? "Processing..."
                    : isSignup
                    ? "Create Account"
                    : "Login"}
                </button>
              </form>
            )}

            {message && (
              <div className="mt-3 rounded-[16px] border border-white/10 bg-white/[0.055] px-4 py-3 text-sm text-white/72">
                {message}
              </div>
            )}

            {!otpStep && (
              <div className="mt-4 rounded-[18px] border border-white/8 bg-white/[0.04] p-3 text-center">
                <p className="text-sm text-white/52">
                  {isSignup ? "Already have an account?" : "New to this platform?"}
                </p>

                <button
                  type="button"
                  onClick={handleSwitchMode}
                  className="mt-2 inline-flex items-center gap-2 text-sm font-black text-white transition hover:text-[#92a7ff]"
                >
                  {isSignup ? "Login here" : "Create account"}
                </button>
              </div>
            )}

            {otpStep && (
              <div className="mt-4 rounded-[18px] border border-white/8 bg-white/[0.04] p-3 text-center">
                <p className="text-sm text-white/52">
                  Enter the OTP sent to your email address.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setOtpStep(false)
                    setMessage("")
                  }}
                  className="mt-2 inline-flex items-center gap-2 text-sm font-black text-white transition hover:text-[#92a7ff]"
                >
                  Edit signup details
                </button>
              </div>
            )}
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
  readOnly = false,
  maxLength,
}) => {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/42">
        {icon}
      </div>

      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        readOnly={readOnly}
        maxLength={maxLength}
        className="h-11 w-full rounded-[16px] border border-white/10 bg-white/[0.055] pl-11 pr-4 text-sm font-semibold text-white outline-none transition placeholder:text-white/34 focus:border-[#92a7ff]/50 focus:bg-white/[0.075] focus:shadow-[0_0_0_4px_rgba(146,167,255,0.10)] read-only:cursor-not-allowed read-only:opacity-75"
      />
    </div>
  )
}

const PageBackground = () => {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[#030305]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(30,48,142,0.38),transparent_36%),radial-gradient(circle_at_90%_20%,rgba(20,33,92,0.28),transparent_32%),radial-gradient(circle_at_0%_55%,rgba(24,36,96,0.26),transparent_35%)]" />
      <motion.div
        animate={{
          x: ["-18%", "18%", "-18%"],
          opacity: [0.05, 0.14, 0.05],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-y-0 left-0 w-[58%] skew-x-[-12deg] bg-gradient-to-r from-transparent via-[#3454ff]/20 to-transparent blur-2xl"
      />
      <div className="absolute inset-0 opacity-[0.08] bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.18)_1px,transparent_0)] [background-size:28px_28px]" />
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#071250]/35 to-transparent" />
    </div>
  )
}

export default AuthPage