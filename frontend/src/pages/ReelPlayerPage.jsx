import React, { useMemo, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import {
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  Film,
} from "lucide-react"

const easeOutExpo = [0.16, 1, 0.3, 1]

const ReelPlayerPage = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const stateReels = location.state?.reels || []
  const stateReel = location.state?.reel || null
  const initialIndex = Number(location.state?.index || 0)

  const [activeIndex, setActiveIndex] = useState(initialIndex)

  const reels = useMemo(() => {
    if (stateReels.length) return stateReels
    if (stateReel) return [stateReel]
    return []
  }, [stateReels, stateReel])

  const activeReel = reels[activeIndex] || stateReel
  const canMove = reels.length > 1

  const handlePrev = () => {
    if (!canMove) return
    setActiveIndex((prev) => (prev === 0 ? reels.length - 1 : prev - 1))
  }

  const handleNext = () => {
    if (!canMove) return
    setActiveIndex((prev) => (prev + 1) % reels.length)
  }

  if (!activeReel) {
    return (
      <div className="min-h-screen overflow-hidden bg-[#030305] text-white">
        <PageBackground />

        <div className="relative z-10 mx-auto flex min-h-screen max-w-5xl items-center justify-center px-4 py-10">
          <motion.div
            initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
            className="w-full rounded-[22px] border border-white/10 bg-white/[0.055] p-8 text-center shadow-[0_28px_90px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
              <Film className="h-6 w-6 text-white" />
            </div>

            <h1 className="mt-5 text-3xl font-semibold tracking-[-0.04em]">
              Reel not found
            </h1>

            <p className="mt-3 text-sm leading-7 text-white/55">
              Please open a reel from the homepage reel section.
            </p>

            <button
              onClick={() => navigate("/")}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:scale-[1.02]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </button>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[#030305] text-white">
      <PageBackground />

      <div className="relative z-10 w-full px-3 py-4 sm:px-5 lg:px-7">
        <div className="mb-4 flex items-center justify-start">
          <motion.button
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => navigate("/")}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.055] text-white shadow-[0_16px_42px_rgba(0,0,0,0.34)] backdrop-blur-2xl transition hover:bg-white/[0.09]"
            aria-label="Back to home"
          >
            <ArrowLeft className="h-5 w-5" />
          </motion.button>
        </div>

        <motion.section
          initial={{ opacity: 0, y: 20, scale: 0.985, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.65, ease: easeOutExpo }}
          className="relative w-full overflow-hidden rounded-[18px] border border-white/10 bg-black shadow-[0_28px_100px_rgba(0,0,0,0.62)] sm:rounded-[24px]"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-black/60 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-black/60 to-transparent" />

          <AnimatePresence mode="wait">
            <motion.video
              key={activeReel._id || activeReel.videoUrl || activeIndex}
              src={activeReel.videoUrl}
              autoPlay
              controls
              playsInline
              className="relative z-0 h-[62vh] min-h-[320px] max-h-[620px] w-full bg-black object-contain sm:h-[66vh] lg:h-[70vh]"
              initial={{ opacity: 0.2, scale: 1.01 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.2, scale: 0.99 }}
              transition={{ duration: 0.4, ease: easeOutExpo }}
            />
          </AnimatePresence>

          {canMove && (
            <>
              <PlayerArrow direction="left" onClick={handlePrev} />
              <PlayerArrow direction="right" onClick={handleNext} />
            </>
          )}
        </motion.section>

        {canMove && (
          <div className="mt-4 flex items-center justify-center gap-2">
            {reels.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-2 rounded-full transition-all ${
                  activeIndex === index
                    ? "w-8 bg-white"
                    : "w-2 bg-white/25 hover:bg-white/45"
                }`}
                aria-label={`Open reel ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

const PlayerArrow = ({ direction, onClick }) => {
  const Icon = direction === "left" ? ChevronLeft : ChevronRight
  const position = direction === "left" ? "left-3 sm:left-5" : "right-3 sm:right-5"

  return (
    <motion.button
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={`absolute ${position} top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white shadow-[0_16px_42px_rgba(0,0,0,0.45)] backdrop-blur-xl transition hover:bg-black/82 sm:h-12 sm:w-12`}
    >
      <Icon className="h-5 w-5" />
    </motion.button>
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
    </div>
  )
}

export default ReelPlayerPage