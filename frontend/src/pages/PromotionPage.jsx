import React from "react"
import { motion } from "framer-motion"
import { useNavigate } from "react-router-dom"
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Crown,
  Sparkles,
  CalendarDays,
  Gem,
} from "lucide-react"

const easeOutExpo = [0.16, 1, 0.3, 1]

const pageReveal = {
  hidden: { opacity: 0, y: 18, scale: 0.992, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: easeOutExpo },
  },
}

const softReveal = {
  hidden: { opacity: 0, y: 14, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.42, ease: easeOutExpo },
  },
}

const staggerWrap = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
}

const PLANS = [
  {
    title: "6-Month",
    price: "₹7 Lakhs",
    badge: "Growth Plan",
    icon: CalendarDays,
    featured: false,
    button: "Let’s Start",
    points: [
      "1 Main Big Event",
      "4 Curated Events / Community Activations",
      "6+ Content Productions",
      "Social Media Promotion",
      "Brand Visibility Slot",
      "Growth Strategy & Reports",
    ],
  },
  {
    title: "12-Month",
    price: "₹12 Lakhs",
    badge: "Most Popular",
    icon: Crown,
    featured: true,
    button: "Let’s Start",
    points: [
      "2 Main Big Events",
      "10 Curated Events / Community Activations",
      "12+ Content Productions",
      "Social Media Promotion",
      "Brand Visibility Slot",
      "Workshops & Challenges",
      "Growth Strategy & Reports",
    ],
  },
  {
    title: "Custom",
    price: "Tailored Package",
    badge: "Flexible Plan",
    icon: Gem,
    featured: false,
    button: "Let’s Discuss",
    points: [
      "Custom event and workshop mix",
      "Flexible content production plan",
      "Ideal for specific campaigns or objectives",
      "Brand visibility based on requirement",
      "Strategy planned according to your goals",
    ],
  },
]

const PromotionPage = () => {
  const navigate = useNavigate()

  return (
    <div className="promotion-scroll min-h-screen overflow-x-hidden bg-[#030305] text-[#dce7ff] selection:bg-[#9fb3ff]/25 selection:text-white">
      <PageBackground />

      <div className="relative z-10 mx-auto w-full max-w-[1540px] px-3 pb-12 pt-4 sm:px-5 lg:px-8">
        <motion.div
          variants={pageReveal}
          initial="hidden"
          animate="visible"
          className="relative overflow-hidden rounded-[22px] border border-[#9fb3ff]/14 bg-[#07080d]/88 p-4 shadow-[0_24px_90px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:p-6 lg:p-8"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-18%,rgba(159,179,255,0.20),transparent_44%),linear-gradient(145deg,rgba(255,255,255,0.045),transparent_48%)]" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9fb3ff]/48 to-transparent" />

          <div className="relative flex flex-col items-center text-center">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-4 py-2 text-[10px] font-black uppercase tracking-[0.16em] text-[#cbd8ff] shadow-[0_14px_40px_rgba(0,0,0,0.26)] backdrop-blur-2xl transition hover:bg-[#9fb3ff]/12 hover:text-[#eef3ff]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#9fb3ff]" />
              Home
            </button>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#cbd8ff] backdrop-blur-2xl sm:text-[11px]">
              <Sparkles className="h-3.5 w-3.5 text-[#9fb3ff]" />
              Promotion Plans
            </div>

            <h1 className="mt-5 max-w-5xl text-3xl font-black leading-[1.02] tracking-[-0.06em] text-[#eef3ff]/92 sm:text-5xl lg:text-6xl xl:text-7xl">
              Choose Your Brand Visibility Plan
            </h1>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-[#dce7ff]/62 sm:text-base lg:text-lg">
              Select a promotion plan designed for event visibility, workshop
              reach, content production, and long-term brand collaboration.
            </p>
          </div>

          <motion.div
            variants={staggerWrap}
            initial="hidden"
            animate="visible"
            className="relative mt-8 grid gap-4 lg:mt-10 lg:grid-cols-3"
          >
            {PLANS.map((plan) => (
              <PlanCard key={plan.title} plan={plan} />
            ))}
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        html { scroll-behavior: smooth; }

        .promotion-scroll {
          -webkit-font-smoothing: antialiased;
          text-rendering: geometricPrecision;
        }

        .promotion-scroll * {
          -webkit-tap-highlight-color: transparent;
        }
      `}</style>
    </div>
  )
}

const PlanCard = ({ plan }) => {
  const Icon = plan.icon

  return (
    <motion.div
      variants={softReveal}
      whileHover={{ y: -6, scale: 1.012 }}
      transition={{ type: "spring", stiffness: 190, damping: 22 }}
      className={`group relative overflow-hidden rounded-[22px] border p-4 shadow-[0_22px_82px_rgba(0,0,0,0.66),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:p-5 lg:p-6 ${
        plan.featured
          ? "border-[#9fb3ff]/46 bg-[#9fb3ff]/12"
          : "border-[#9fb3ff]/14 bg-[#030305]/48"
      }`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(159,179,255,0.18),transparent_42%),linear-gradient(145deg,rgba(255,255,255,0.04),transparent_48%)]" />

      {plan.featured && (
        <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#6f43ff] via-[#9fb3ff] to-[#cbd8ff]" />
      )}

      <div className="relative">
        <div className="flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-[#cbd8ff]/72">
            <Icon className="h-3.5 w-3.5 text-[#9fb3ff]" />
            {plan.badge}
          </div>

          {plan.featured && (
            <div className="rounded-full bg-[#9fb3ff] px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-[#030305]">
              Best
            </div>
          )}
        </div>

        <div className="mt-7 border-b border-[#9fb3ff]/12 pb-6">
          <h2 className="text-3xl font-black tracking-[-0.055em] text-[#eef3ff]/92 sm:text-4xl">
            {plan.title}
          </h2>

          <p className="mt-3 text-2xl font-black tracking-[-0.04em] text-[#cbd8ff] sm:text-3xl">
            {plan.price}
          </p>
        </div>

        <div className="mt-6 space-y-4">
          {plan.points.map((point) => (
            <div key={point} className="flex items-start gap-3">
              <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/10">
                <Check className="h-4 w-4 text-[#9fb3ff]" />
              </div>
              <p className="text-sm leading-6 text-[#dce7ff]/72 sm:text-base">
                {point}
              </p>
            </div>
          ))}
        </div>

        <button
          type="button"
          className={`mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-black shadow-[0_16px_42px_rgba(159,179,255,0.18)] transition hover:scale-[1.01] ${
            plan.featured
              ? "bg-[#9fb3ff] text-[#030305] hover:bg-[#cbd8ff]"
              : "border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 text-[#e2ebff]/82 hover:bg-[#9fb3ff]/12"
          }`}
        >
          {plan.button}
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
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

export default PromotionPage