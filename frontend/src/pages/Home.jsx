
// import React, { useEffect, useMemo, useState } from "react"
// import { motion, AnimatePresence } from "framer-motion"
// import { useNavigate } from "react-router-dom"
// import {
//   ChevronLeft,
//   ChevronRight,
//   Quote,
//   Sparkles,
//   Crown,
//   Play,
//   ArrowUpRight,
// } from "lucide-react"
// import api from "../api/api"
// import { useAuth } from "../context/AuthContext"

// const easeOutExpo = [0.16, 1, 0.3, 1]

// const softReveal = {
//   hidden: { opacity: 0, y: 24, filter: "blur(10px)" },
//   visible: {
//     opacity: 1,
//     y: 0,
//     filter: "blur(0px)",
//     transition: { duration: 0.7, ease: easeOutExpo },
//   },
// }

// const getResponsiveCounts = () => {
//   if (typeof window === "undefined") {
//     return { posterCount: 5, reelCount: 4 }
//   }

//   const width = window.innerWidth

//   if (width < 640) {
//     return { posterCount: 1, reelCount: 1 }
//   }

//   if (width < 1024) {
//     return { posterCount: 2, reelCount: 2 }
//   }

//   if (width < 1280) {
//     return { posterCount: 3, reelCount: 3 }
//   }

//   return { posterCount: 5, reelCount: 4 }
// }

// const Home = () => {
//   const navigate = useNavigate()
//   const { isAuthenticated, role } = useAuth()

//   const [data, setData] = useState({
//     videos: [],
//     activities: [],
//     groupedActivities: [],
//     reels: [],
//     reviews: [],
//     aboutUsImage: null,
//     promotionImage: null,
//   })
//   const [loading, setLoading] = useState(true)
//   const [activeVideoIndex, setActiveVideoIndex] = useState(0)
//   const [groupedActivityIndexes, setGroupedActivityIndexes] = useState({})
//   const [reelIndex, setReelIndex] = useState(0)
//   const [responsiveCounts, setResponsiveCounts] = useState(getResponsiveCounts)

//   const posterCount = responsiveCounts.posterCount
//   const reelCount = responsiveCounts.reelCount

//   useEffect(() => {
//     const handleResize = () => {
//       setResponsiveCounts(getResponsiveCounts())
//     }

//     handleResize()
//     window.addEventListener("resize", handleResize)

//     return () => window.removeEventListener("resize", handleResize)
//   }, [])

//   useEffect(() => {
//     setGroupedActivityIndexes((prev) => {
//       const next = { ...prev }

//       Object.keys(next).forEach((key) => {
//         const group = data.groupedActivities.find(
//           (item, index) => String(item._id || index) === String(key)
//         )

//         if (!group) return

//         const maxStart = Math.max((group.items || []).length - posterCount, 0)
//         next[key] = Math.min(next[key] || 0, maxStart)
//       })

//       return next
//     })
//   }, [posterCount, data.groupedActivities])

//   useEffect(() => {
//     const maxStart = Math.max(data.reels.length - reelCount, 0)
//     setReelIndex((prev) => Math.min(prev, maxStart))
//   }, [reelCount, data.reels.length])

//   useEffect(() => {
//     const fetchHomeData = async () => {
//       try {
//         setLoading(true)
//         const res = await api.get("/public/home")
//         if (res.data.success) {
//           const payload =
//             res.data.data || {
//               videos: [],
//               activities: [],
//               groupedActivities: [],
//               reels: [],
//               reviews: [],
//               aboutUsImage: null,
//               promotionImage: null,
//             }

//           setData(payload)

//           const initialIndexes = {}
//           ;(payload.groupedActivities || []).forEach((group, index) => {
//             initialIndexes[group._id || index] = 0
//           })
//           setGroupedActivityIndexes(initialIndexes)
//         }
//       } catch (error) {
//         console.log(error)
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchHomeData()
//   }, [])

//   useEffect(() => {
//     if (!data.videos.length) return

//     const interval = setInterval(() => {
//       setActiveVideoIndex((prev) => (prev + 1) % data.videos.length)
//     }, 5500)

//     return () => clearInterval(interval)
//   }, [data.videos])

//   useEffect(() => {
//     setReelIndex(0)
//   }, [data.reels])

//   const activityLoop = useMemo(() => {
//     return data.activities?.length
//       ? [...data.activities, ...data.activities, ...data.activities]
//       : []
//   }, [data.activities])

//   const reviewLoop = useMemo(() => {
//     return data.reviews?.length ? [...data.reviews, ...data.reviews] : []
//   }, [data.reviews])

//   const activeVideo = data.videos[activeVideoIndex]

//   const handlePrevVideo = () => {
//     if (!data.videos.length) return
//     setActiveVideoIndex((prev) =>
//       prev === 0 ? data.videos.length - 1 : prev - 1
//     )
//   }

//   const handleNextVideo = () => {
//     if (!data.videos.length) return
//     setActiveVideoIndex((prev) => (prev + 1) % data.videos.length)
//   }

//   const handleGroupedLeft = (groupKey) => {
//     setGroupedActivityIndexes((prev) => ({
//       ...prev,
//       [groupKey]: Math.max((prev[groupKey] || 0) - 1, 0),
//     }))
//   }

//   const handleGroupedRight = (groupKey, itemsLength) => {
//     const maxStart = Math.max(itemsLength - posterCount, 0)
//     setGroupedActivityIndexes((prev) => ({
//       ...prev,
//       [groupKey]: Math.min((prev[groupKey] || 0) + 1, maxStart),
//     }))
//   }

//   const handleReelLeft = () => {
//     if (!data.reels.length) return
//     setReelIndex((prev) => Math.max(prev - 1, 0))
//   }

//   const handleReelRight = () => {
//     if (!data.reels.length) return
//     const maxStart = Math.max(data.reels.length - reelCount, 0)
//     setReelIndex((prev) => Math.min(prev + 1, maxStart))
//   }

//   const handleProtectedViewMore = (itemId) => {
//     if (isAuthenticated && role === "client") {
//       navigate(`/complete-detail/${itemId}`)
//       return
//     }

//     window.scrollTo({
//       top: 0,
//       left: 0,
//       behavior: "smooth",
//     })

//     window.dispatchEvent(new Event("highlight-auth-buttons"))
//   }

//   const openReel = (item, index) => {
//     navigate(`/reels/${item._id || index}`, {
//       state: {
//         reel: item,
//         reels: data.reels,
//         index,
//       },
//     })
//   }

//   return (
//     <div className="home-ott-scroll min-h-screen overflow-x-hidden bg-[#030305] text-white selection:bg-[#1234ff]/30 selection:text-white">
//       <PageBackground />

//       <div className="relative z-10 w-full">
//         <HeroSection
//           loading={loading}
//           data={data}
//           activeVideo={activeVideo}
//           activeVideoIndex={activeVideoIndex}
//           setActiveVideoIndex={setActiveVideoIndex}
//           handlePrevVideo={handlePrevVideo}
//           handleNextVideo={handleNextVideo}
//         />

//         <main className="mx-auto w-full max-w-[1780px] px-3 pb-12 pt-7 sm:px-5 lg:px-7 xl:px-10">
//           <motion.section
//             variants={softReveal}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.35 }}
//             className="mx-auto mb-7 max-w-4xl text-center sm:mb-9 lg:mb-10"
//           >
//             <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#dbe6ff] shadow-[0_16px_50px_rgba(0,0,0,0.28)] backdrop-blur-2xl">
//               <Sparkles className="h-3.5 w-3.5 text-[#92a7ff]" />
//               Scroll Crafted Experience
//             </div>
//             <h2 className="mt-4 text-2xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
//               Every section now opens like a premium travel story.
//             </h2>
//             <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-white/58 sm:text-base">
//               Left-right cinematic blocks, smooth reveal motion, floating glass
//               panels, and lightweight animations for a feather-flow homepage.
//             </p>
//           </motion.section>

//           <ContentSection title="Activities" compact>
//             {loading ? (
//               <ShelfEmpty label="Loading activities..." />
//             ) : activityLoop.length === 0 ? (
//               <ShelfEmpty label="No active activities available" />
//             ) : (
//               <ActivityNameRail activityLoop={activityLoop} />
//             )}
//           </ContentSection>

//           {loading ? (
//             <ContentSection title="Explore by Activity">
//               <ShelfEmpty label="Loading added activities..." />
//             </ContentSection>
//           ) : data.groupedActivities.length === 0 ? (
//             <ContentSection title="Explore by Activity">
//               <ShelfEmpty label="No added activities available" />
//             </ContentSection>
//           ) : (
//             data.groupedActivities.map((group, groupIndex) => {
//               const groupKey = group._id || groupIndex
//               const items = group.items || []
//               const currentStart = groupedActivityIndexes[groupKey] || 0
//               const visibleItems = items.slice(
//                 currentStart,
//                 currentStart + posterCount
//               )
//               const canGoLeft = currentStart > 0
//               const canGoRight = currentStart + posterCount < items.length

//               return (
//                 <React.Fragment key={groupKey}>
//                   <ContentSection title={group.name} action="Explore">
//                     {items.length ? (
//                       <PosterRail
//                         groupKey={groupKey}
//                         items={items}
//                         visibleItems={visibleItems}
//                         canGoLeft={canGoLeft}
//                         canGoRight={canGoRight}
//                         handleGroupedLeft={handleGroupedLeft}
//                         handleGroupedRight={handleGroupedRight}
//                         onProtectedViewMore={handleProtectedViewMore}
//                       />
//                     ) : (
//                       <ShelfEmpty label="No active items under this activity" />
//                     )}
//                   </ContentSection>

//                   {groupIndex === 0 && data.aboutUsImage?.imageUrl && (
//                     <WideBanner
//                       title="About Us"
//                       subtitle="Know the story behind our premium travel experiences."
//                       imageUrl={data.aboutUsImage.imageUrl}
//                       onClick={() => navigate("/aboutus")}
//                     />
//                   )}

//                   {groupIndex === 1 && data.promotionImage?.imageUrl && (
//                     <WideBanner
//                       title="Promotion"
//                       subtitle="Explore the latest visibility campaigns and premium offers."
//                       imageUrl={data.promotionImage.imageUrl}
//                       onClick={() => navigate("/promotion")}
//                       alignRight
//                     />
//                   )}
//                 </React.Fragment>
//               )
//             })
//           )}

//           <ContentSection title="Reels" action="Watch">
//             {loading ? (
//               <ShelfEmpty label="Loading reels..." />
//             ) : data.reels.length === 0 ? (
//               <ShelfEmpty label="No active reels available" />
//             ) : (
//               <ReelPosterRail
//                 reels={data.reels}
//                 reelIndex={reelIndex}
//                 reelCount={reelCount}
//                 onLeft={handleReelLeft}
//                 onRight={handleReelRight}
//                 onOpen={openReel}
//               />
//             )}
//           </ContentSection>

//           <ContentSection title="Reviews" compact>
//             {loading ? (
//               <ShelfEmpty label="Loading reviews..." />
//             ) : reviewLoop.length === 0 ? (
//               <ShelfEmpty label="No active reviews available" />
//             ) : (
//               <ReviewRail reviewLoop={reviewLoop} />
//             )}
//           </ContentSection>
//         </main>
//       </div>

//       <style>{`
//         html { scroll-behavior: smooth; }

//         .home-ott-scroll {
//           -webkit-font-smoothing: antialiased;
//           text-rendering: geometricPrecision;
//         }

//         .home-ott-scroll * { -webkit-tap-highlight-color: transparent; }

//         .home-activity-name-marquee {
//           animation: homeActivityNameMarquee 24s linear infinite;
//           will-change: transform;
//         }

//         .home-review-marquee {
//           animation: homeReviewMarquee 36s linear infinite;
//           will-change: transform;
//         }

//         .home-activity-name-marquee:hover,
//         .home-review-marquee:hover {
//           animation-play-state: paused;
//         }

//         @keyframes homeActivityNameMarquee {
//           0% { transform: translateX(0); }
//           100% { transform: translateX(-33.3333%); }
//         }

//         @keyframes homeReviewMarquee {
//           0% { transform: translateX(0); }
//           100% { transform: translateX(-50%); }
//         }

//         .line-clamp-1{
//           display:-webkit-box;
//           -webkit-line-clamp:1;
//           -webkit-box-orient:vertical;
//           overflow:hidden;
//         }

//         .line-clamp-2{
//           display:-webkit-box;
//           -webkit-line-clamp:2;
//           -webkit-box-orient:vertical;
//           overflow:hidden;
//         }

//         .line-clamp-3{
//           display:-webkit-box;
//           -webkit-line-clamp:3;
//           -webkit-box-orient:vertical;
//           overflow:hidden;
//         }

//         @media (max-width: 640px) {
//           .home-activity-name-marquee { animation-duration: 30s; }
//           .home-review-marquee { animation-duration: 44s; }
//         }
//       `}</style>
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
//       <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#071250]/35 to-transparent" />
//     </div>
//   )
// }

// const HeroSection = ({
//   loading,
//   data,
//   activeVideo,
//   activeVideoIndex,
//   setActiveVideoIndex,
//   handlePrevVideo,
//   handleNextVideo,
// }) => {
//   return (
//     <motion.section
//       initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
//       animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
//       transition={{ duration: 0.62, ease: easeOutExpo }}
//       className="relative overflow-hidden border-b border-white/8 bg-black shadow-[0_28px_110px_rgba(0,0,0,0.55)]"
//     >
//       {loading ? (
//         <EmptyHero label="Loading featured video..." />
//       ) : !data.videos.length ? (
//         <EmptyHero label="No active videos available" />
//       ) : (
//         <div className="relative">
//           <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b from-black/60 to-transparent" />
//           <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[55%] bg-gradient-to-r from-black/88 via-black/45 to-transparent" />
//           <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[24%] bg-gradient-to-l from-black/50 to-transparent" />

//           <div className="relative h-[285px] overflow-hidden sm:h-[370px] lg:h-[470px] xl:h-[540px] 2xl:h-[590px]">
//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={activeVideo?._id || activeVideoIndex}
//                 initial={{ opacity: 0.25, scale: 1.025 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 exit={{ opacity: 0.1, scale: 0.99 }}
//                 transition={{ duration: 0.62, ease: easeOutExpo }}
//                 className="absolute inset-0"
//               >
//                 <motion.video
//                   src={activeVideo?.videoUrl}
//                   autoPlay
//                   muted
//                   loop
//                   playsInline
//                   controls
//                   className="h-full w-full object-cover"
//                   animate={{ scale: [1, 1.018, 1] }}
//                   transition={{
//                     duration: 18,
//                     repeat: Infinity,
//                     ease: "easeInOut",
//                   }}
//                 />
//                 <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/88 via-black/10 to-black/20" />
//               </motion.div>
//             </AnimatePresence>
//           </div>

//           <div className="absolute inset-0 z-20 flex items-end px-4 pb-16 sm:px-7 sm:pb-20 lg:px-10 lg:pb-24 xl:px-14">
//             <motion.div
//               initial={{ opacity: 0, x: -24, filter: "blur(8px)" }}
//               animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
//               transition={{ duration: 0.7, delay: 0.08, ease: easeOutExpo }}
//               className="max-w-3xl"
//             >
//               <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#dce6ff] shadow-[0_14px_40px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:text-[11px]">
//                 <Sparkles className="h-3.5 w-3.5 text-[#91a6ff]" />
//                 Featured Experience
//               </div>

//               <h1 className="mt-4 text-3xl font-semibold leading-[1.02] tracking-[-0.055em] text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.65)] sm:text-5xl lg:text-6xl xl:text-7xl">
//                 Premium travel stories with cinematic flow.
//               </h1>

//               <p className="mt-4 max-w-2xl text-sm leading-7 text-white/68 sm:text-base lg:text-lg">
//                 Explore curated experiences, activities, reels, and reviews in a
//                 compact premium platform-style interface.
//               </p>
//             </motion.div>
//           </div>

//           <div className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-between px-3 pb-3 sm:px-5 sm:pb-5 lg:px-8">
//             <div className="flex max-w-[58vw] items-center gap-2 overflow-hidden rounded-full border border-white/10 bg-black/38 px-3 py-2 shadow-[0_18px_54px_rgba(0,0,0,0.36)] backdrop-blur-2xl">
//               {data.videos.map((_, index) => (
//                 <button
//                   key={`video-dot-${index}`}
//                   onClick={() => setActiveVideoIndex(index)}
//                   className={`h-2 shrink-0 rounded-full transition-all duration-300 ${
//                     activeVideoIndex === index
//                       ? "w-8 bg-white shadow-[0_0_18px_rgba(255,255,255,0.38)]"
//                       : "w-2 bg-white/28 hover:bg-white/48"
//                   }`}
//                   aria-label={`Go to video ${index + 1}`}
//                 />
//               ))}
//             </div>

//             <div className="flex items-center gap-2">
//               <ArrowButton onClick={handlePrevVideo} direction="left" />
//               <ArrowButton onClick={handleNextVideo} direction="right" />
//             </div>
//           </div>
//         </div>
//       )}
//     </motion.section>
//   )
// }

// const ContentSection = ({ title, action, children, compact = false }) => {
//   return (
//     <motion.section
//       variants={softReveal}
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true, amount: 0.18 }}
//       className={`${compact ? "mb-7" : "mb-9"} ${
//         compact ? "sm:mb-8" : "sm:mb-10"
//       }`}
//     >
//       <div className="mb-3 flex items-center justify-between gap-4 px-1 sm:mb-4">
//         <h2 className="text-xl font-semibold tracking-[-0.03em] text-white sm:text-2xl lg:text-3xl">
//           {title}
//         </h2>
//         {action && (
//           <div className="hidden items-center gap-1 text-sm font-semibold text-white/54 sm:flex">
//             {action}
//             <ChevronRight className="h-4 w-4" />
//           </div>
//         )}
//       </div>
//       {children}
//     </motion.section>
//   )
// }

// const ActivityNameRail = ({ activityLoop }) => {
//   return (
//     <div className="relative overflow-hidden py-1">
//       <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#030305] to-transparent sm:w-16" />
//       <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#030305] to-transparent sm:w-16" />
//       <div className="home-activity-name-marquee flex w-max gap-3 sm:gap-4">
//         {activityLoop.map((item, index) => (
//           <motion.div
//             key={`${item._id || "activity"}-${index}`}
//             whileHover={{ y: -5, scale: 1.035 }}
//             className="group relative flex h-[112px] w-[150px] shrink-0 items-center justify-center overflow-hidden rounded-[12px] border border-white/8 bg-[linear-gradient(145deg,#111c66,#081039_58%,#050816)] shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)] sm:h-[132px] sm:w-[185px] lg:h-[150px] lg:w-[220px]"
//           >
//             <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(82,104,255,0.30),transparent_36%),linear-gradient(160deg,transparent_0%,rgba(255,255,255,0.06)_42%,transparent_62%)]" />
//             <div className="pointer-events-none absolute -left-10 top-1/2 h-px w-[120%] rotate-[12deg] bg-gradient-to-r from-transparent via-[#ff3e8a]/45 to-transparent" />
//             <div className="pointer-events-none absolute left-0 right-0 top-0 h-1/2 bg-gradient-to-b from-white/8 to-transparent" />
//             <h3 className="relative px-3 text-center text-sm font-black uppercase tracking-wide text-white drop-shadow-[0_5px_14px_rgba(0,0,0,0.6)] sm:text-base lg:text-xl">
//               {item.name}
//             </h3>
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   )
// }

// const PosterRail = ({
//   groupKey,
//   items,
//   visibleItems,
//   canGoLeft,
//   canGoRight,
//   handleGroupedLeft,
//   handleGroupedRight,
//   onProtectedViewMore,
// }) => {
//   return (
//     <div className="relative overflow-hidden">
//       <RailButton
//         direction="left"
//         onClick={() => handleGroupedLeft(groupKey)}
//         disabled={!canGoLeft}
//       />
//       <RailButton
//         direction="right"
//         onClick={() => handleGroupedRight(groupKey, items.length)}
//         disabled={!canGoRight}
//       />

//       <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-5">
//         {visibleItems.map((item) => (
//           <motion.button
//             key={item._id}
//             type="button"
//             whileHover={{ y: -7, scale: 1.025 }}
//             whileTap={{ scale: 0.98 }}
//             onClick={() => onProtectedViewMore(item._id)}
//             className="group relative h-[285px] overflow-hidden rounded-[12px] bg-[#111] text-left shadow-[0_18px_44px_rgba(0,0,0,0.45)] sm:h-[290px] lg:h-[315px] xl:h-[345px]"
//           >
//             <img
//               src={item.primaryImage}
//               alt={item.name}
//               className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"
//             />

//             <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/8 to-transparent opacity-95" />

//             <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
//               <h3 className="line-clamp-2 text-sm font-bold leading-tight text-white sm:text-base">
//                 {item.name}
//               </h3>

//               <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white/72 backdrop-blur-xl">
//                 View More
//                 <ArrowUpRight className="h-3 w-3" />
//               </div>
//             </div>
//           </motion.button>
//         ))}
//       </div>
//     </div>
//   )
// }

// const WideBanner = ({
//   title,
//   subtitle,
//   imageUrl,
//   onClick,
//   alignRight = false,
// }) => {
//   return (
//     <motion.section
//       variants={softReveal}
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true, amount: 0.24 }}
//       className="mb-9 px-0 sm:mb-10"
//     >
//       <motion.button
//         type="button"
//         onClick={onClick}
//         whileHover={{ y: -4, scale: 1.006 }}
//         whileTap={{ scale: 0.99 }}
//         className="group relative h-[150px] w-full overflow-hidden rounded-[16px] bg-black text-left shadow-[0_28px_70px_rgba(0,0,0,0.45)] sm:h-[190px] lg:h-[235px] xl:h-[255px]"
//       >
//         <img
//           src={imageUrl}
//           alt={title}
//           className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
//         />
//         <div className="absolute inset-0 bg-gradient-to-r from-black/82 via-black/30 to-transparent" />
//         <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
//         <div
//           className={`absolute inset-0 flex items-end p-5 sm:p-7 lg:p-9 ${
//             alignRight ? "justify-end text-right" : "justify-start text-left"
//           }`}
//         >
//           <div className="max-w-xl">
//             <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[11px] font-black uppercase tracking-[0.14em] text-black shadow-[0_12px_34px_rgba(0,0,0,0.28)]">
//               <Crown className="h-3.5 w-3.5" />
//               {title}
//             </div>
//             <h3 className="mt-3 text-2xl font-black uppercase tracking-[-0.04em] text-white drop-shadow-[0_8px_24px_rgba(0,0,0,0.65)] sm:text-4xl lg:text-5xl">
//               {title}
//             </h3>
//             <p className="mt-2 line-clamp-2 text-sm leading-6 text-white/74 sm:text-base">
//               {subtitle}
//             </p>
//           </div>
//         </div>
//       </motion.button>
//     </motion.section>
//   )
// }

// const ReelPosterRail = ({
//   reels,
//   reelIndex,
//   reelCount,
//   onLeft,
//   onRight,
//   onOpen,
// }) => {
//   const visibleReels = reels.slice(reelIndex, reelIndex + reelCount)
//   const canGoLeft = reelIndex > 0
//   const canGoRight = reelIndex + reelCount < reels.length

//   return (
//     <div className="relative overflow-hidden">
//       <RailButton direction="left" onClick={onLeft} disabled={!canGoLeft} />
//       <RailButton direction="right" onClick={onRight} disabled={!canGoRight} />

//       <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
//         {visibleReels.map((item, index) => {
//           const originalIndex = reelIndex + index

//           return (
//             <motion.button
//               key={`${item._id || "reel"}-${originalIndex}`}
//               type="button"
//               onClick={() => onOpen(item, originalIndex)}
//               whileHover={{ y: -6, scale: 1.018 }}
//               whileTap={{ scale: 0.98 }}
//               className="group relative h-[148px] overflow-hidden rounded-[12px] bg-[#111] text-left shadow-[0_18px_44px_rgba(0,0,0,0.45)] sm:h-[155px] lg:h-[165px] xl:h-[170px]"
//             >
//               <video
//                 src={item.videoUrl}
//                 muted
//                 playsInline
//                 preload="metadata"
//                 className="h-full w-full object-cover brightness-[0.82] transition duration-700 group-hover:scale-[1.045]"
//               />

//               <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-black/25" />

//               <div className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-black shadow-[0_12px_30px_rgba(0,0,0,0.35)] sm:h-10 sm:w-10">
//                 <Play className="ml-0.5 h-4 w-4 fill-black sm:h-5 sm:w-5" />
//               </div>

//               <div className="absolute inset-x-0 bottom-0 p-3">
//                 <div className="line-clamp-1 text-sm font-bold text-white">
//                   {item.title || item.name || "Reel"}
//                 </div>
//               </div>
//             </motion.button>
//           )
//         })}
//       </div>
//     </div>
//   )
// }

// const ReviewRail = ({ reviewLoop }) => {
//   return (
//     <div className="relative overflow-hidden py-1">
//       <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#030305] to-transparent sm:w-16" />
//       <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#030305] to-transparent sm:w-16" />
//       <div className="home-review-marquee flex w-max gap-3 sm:gap-4">
//         {reviewLoop.map((item, index) => (
//           <motion.div
//             key={`${item._id || "review"}-${index}`}
//             whileHover={{ y: -6, scale: 1.018 }}
//             className="w-[260px] shrink-0 rounded-[14px] border border-white/8 bg-[linear-gradient(145deg,rgba(18,25,58,0.96),rgba(5,6,12,0.98))] p-4 shadow-[0_18px_50px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.06)] sm:w-[315px] lg:w-[360px]"
//           >
//             <div className="flex items-start gap-3">
//               <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-xl">
//                 <Quote className="h-4 w-4" />
//               </div>
//               <div className="min-w-0">
//                 <h3 className="line-clamp-1 text-sm font-bold text-white sm:text-base">
//                   {item.name}
//                 </h3>
//                 <p className="mt-1 line-clamp-1 text-xs text-white/45 sm:text-sm">
//                   {item.designation}
//                 </p>
//               </div>
//             </div>
//             <p className="mt-4 line-clamp-3 text-sm leading-7 text-white/66">
//               {item.reviewText}
//             </p>
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   )
// }

// const RailButton = ({ direction, onClick, disabled }) => {
//   const Icon = direction === "left" ? ChevronLeft : ChevronRight
//   const position = direction === "left" ? "left-1" : "right-1"

//   return (
//     <motion.button
//       type="button"
//       onClick={onClick}
//       disabled={disabled}
//       whileHover={disabled ? undefined : { scale: 1.06 }}
//       whileTap={disabled ? undefined : { scale: 0.96 }}
//       className={`absolute ${position} top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/70 text-white shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl transition hover:bg-black/86 disabled:pointer-events-none disabled:opacity-0 sm:h-10 sm:w-10 lg:h-11 lg:w-11`}
//     >
//       <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
//     </motion.button>
//   )
// }

// const ArrowButton = ({ onClick, direction = "right", disabled = false }) => {
//   const Icon = direction === "left" ? ChevronLeft : ChevronRight

//   return (
//     <motion.button
//       whileHover={disabled ? undefined : { y: -2, scale: 1.04 }}
//       whileTap={disabled ? undefined : { scale: 0.97 }}
//       onClick={onClick}
//       disabled={disabled}
//       className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/38 text-white shadow-[0_16px_40px_rgba(0,0,0,0.34)] backdrop-blur-2xl transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35 sm:h-11 sm:w-11"
//     >
//       <Icon className="h-4 w-4" />
//     </motion.button>
//   )
// }

// const EmptyHero = ({ label }) => {
//   return (
//     <div className="flex min-h-[285px] items-center justify-center text-center text-white/45 sm:min-h-[370px] lg:min-h-[470px]">
//       {label}
//     </div>
//   )
// }

// const ShelfEmpty = ({ label }) => {
//   return (
//     <div className="rounded-[14px] border border-dashed border-white/10 bg-white/5 px-4 py-8 text-center text-white/45 shadow-[0_18px_50px_rgba(0,0,0,0.26)] backdrop-blur-2xl">
//       {label}
//     </div>
//   )
// }

// export default Home










// // export default Home
// import React, { useEffect, useMemo, useState } from "react"
// import { motion, AnimatePresence } from "framer-motion"
// import { useNavigate } from "react-router-dom"
// import {
//   ChevronLeft,
//   ChevronRight,
//   Quote,
//   Sparkles,
//   Crown,
//   Play,
//   ArrowUpRight,
// } from "lucide-react"
// import api from "../api/api"
// import { useAuth } from "../context/AuthContext"

// const easeOutExpo = [0.16, 1, 0.3, 1]

// const softReveal = {
//   hidden: { opacity: 0, y: 24, filter: "blur(10px)" },
//   visible: {
//     opacity: 1,
//     y: 0,
//     filter: "blur(0px)",
//     transition: { duration: 0.7, ease: easeOutExpo },
//   },
// }

// const getResponsiveCounts = () => {
//   if (typeof window === "undefined") {
//     return { posterCount: 5, reelCount: 5 }
//   }

//   const width = window.innerWidth

//   if (width < 640) {
//     return { posterCount: 2, reelCount: 2 }
//   }

//   if (width < 1024) {
//     return { posterCount: 2, reelCount: 2 }
//   }

//   if (width < 1280) {
//     return { posterCount: 3, reelCount: 3 }
//   }

//   return { posterCount: 5, reelCount: 5 }
// }

// const Home = () => {
//   const navigate = useNavigate()
//   const { isAuthenticated, role } = useAuth()

//   const [data, setData] = useState({
//     videos: [],
//     activities: [],
//     groupedActivities: [],
//     reels: [],
//     reviews: [],
//     aboutUsImage: null,
//     promotionImage: null,
//   })
//   const [loading, setLoading] = useState(true)
//   const [activeVideoIndex, setActiveVideoIndex] = useState(0)
//   const [groupedActivityIndexes, setGroupedActivityIndexes] = useState({})
//   const [reelIndex, setReelIndex] = useState(0)
//   const [responsiveCounts, setResponsiveCounts] = useState(getResponsiveCounts)

//   const posterCount = responsiveCounts.posterCount
//   const reelCount = responsiveCounts.reelCount

//   useEffect(() => {
//     const handleResize = () => {
//       setResponsiveCounts(getResponsiveCounts())
//     }

//     handleResize()
//     window.addEventListener("resize", handleResize)

//     return () => window.removeEventListener("resize", handleResize)
//   }, [])

//   useEffect(() => {
//     setGroupedActivityIndexes((prev) => {
//       const next = { ...prev }

//       Object.keys(next).forEach((key) => {
//         const group = data.groupedActivities.find(
//           (item, index) => String(item._id || index) === String(key)
//         )

//         if (!group) return

//         const maxStart = Math.max((group.items || []).length - posterCount, 0)
//         next[key] = Math.min(next[key] || 0, maxStart)
//       })

//       return next
//     })
//   }, [posterCount, data.groupedActivities])

//   useEffect(() => {
//     const maxStart = Math.max(data.reels.length - reelCount, 0)
//     setReelIndex((prev) => Math.min(prev, maxStart))
//   }, [reelCount, data.reels.length])

//   useEffect(() => {
//     const fetchHomeData = async () => {
//       try {
//         setLoading(true)
//         const res = await api.get("/public/home")
//         if (res.data.success) {
//           const payload =
//             res.data.data || {
//               videos: [],
//               activities: [],
//               groupedActivities: [],
//               reels: [],
//               reviews: [],
//               aboutUsImage: null,
//               promotionImage: null,
//             }

//           setData(payload)

//           const initialIndexes = {}
//           ;(payload.groupedActivities || []).forEach((group, index) => {
//             initialIndexes[group._id || index] = 0
//           })
//           setGroupedActivityIndexes(initialIndexes)
//         }
//       } catch (error) {
//         console.log(error)
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchHomeData()
//   }, [])

//   useEffect(() => {
//     if (!data.videos.length) return

//     const interval = setInterval(() => {
//       setActiveVideoIndex((prev) => (prev + 1) % data.videos.length)
//     }, 5500)

//     return () => clearInterval(interval)
//   }, [data.videos])

//   useEffect(() => {
//     setReelIndex(0)
//   }, [data.reels])

//   const activityLoop = useMemo(() => {
//     return data.activities?.length
//       ? [...data.activities, ...data.activities, ...data.activities]
//       : []
//   }, [data.activities])

//   const reviewLoop = useMemo(() => {
//     return data.reviews?.length ? [...data.reviews, ...data.reviews] : []
//   }, [data.reviews])

//   const activeVideo = data.videos[activeVideoIndex]

//   const handlePrevVideo = () => {
//     if (!data.videos.length) return
//     setActiveVideoIndex((prev) =>
//       prev === 0 ? data.videos.length - 1 : prev - 1
//     )
//   }

//   const handleNextVideo = () => {
//     if (!data.videos.length) return
//     setActiveVideoIndex((prev) => (prev + 1) % data.videos.length)
//   }

//   const handleGroupedLeft = (groupKey) => {
//     setGroupedActivityIndexes((prev) => ({
//       ...prev,
//       [groupKey]: Math.max((prev[groupKey] || 0) - 1, 0),
//     }))
//   }

//   const handleGroupedRight = (groupKey, itemsLength) => {
//     const maxStart = Math.max(itemsLength - posterCount, 0)
//     setGroupedActivityIndexes((prev) => ({
//       ...prev,
//       [groupKey]: Math.min((prev[groupKey] || 0) + 1, maxStart),
//     }))
//   }

//   const handleReelLeft = () => {
//     if (!data.reels.length) return
//     setReelIndex((prev) => Math.max(prev - 1, 0))
//   }

//   const handleReelRight = () => {
//     if (!data.reels.length) return
//     const maxStart = Math.max(data.reels.length - reelCount, 0)
//     setReelIndex((prev) => Math.min(prev + 1, maxStart))
//   }

//   const handleProtectedViewMore = (itemId) => {
//     if (isAuthenticated && role === "client") {
//       navigate(`/complete-detail/${itemId}`)
//       return
//     }

//     window.scrollTo({
//       top: 0,
//       left: 0,
//       behavior: "smooth",
//     })

//     window.dispatchEvent(new Event("highlight-auth-buttons"))
//   }

//   const openReel = (item, index) => {
//     navigate(`/reels/${item._id || index}`, {
//       state: {
//         reel: item,
//         reels: data.reels,
//         index,
//       },
//     })
//   }

//   return (
//     <div className="home-ott-scroll min-h-screen overflow-x-hidden bg-[#030305] text-white selection:bg-[#1234ff]/30 selection:text-white">
//       <PageBackground />

//       <div className="relative z-10 w-full">
//         <HeroSection
//           loading={loading}
//           data={data}
//           activeVideo={activeVideo}
//           activeVideoIndex={activeVideoIndex}
//           setActiveVideoIndex={setActiveVideoIndex}
//           handlePrevVideo={handlePrevVideo}
//           handleNextVideo={handleNextVideo}
//         />

//         <main className="mx-auto w-full max-w-[1780px] px-3 pb-12 pt-7 sm:px-5 lg:px-7 xl:px-10">
//           <motion.section
//             variants={softReveal}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true, amount: 0.35 }}
//             className="mx-auto mb-7 max-w-4xl text-center sm:mb-9 lg:mb-10"
//           >
//             <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#dbe6ff] shadow-[0_16px_50px_rgba(0,0,0,0.28)] backdrop-blur-2xl">
//               <Sparkles className="h-3.5 w-3.5 text-[#92a7ff]" />
//               Scroll Crafted Experience
//             </div>
//             <h2 className="mt-4 text-2xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
//               Every section now opens like a premium travel story.
//             </h2>
//             <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-white/58 sm:text-base">
//               Left-right cinematic blocks, smooth reveal motion, floating glass
//               panels, and lightweight animations for a feather-flow homepage.
//             </p>
//           </motion.section>

//           <ContentSection title="Activities" compact>
//             {loading ? (
//               <ShelfEmpty label="Loading activities..." />
//             ) : activityLoop.length === 0 ? (
//               <ShelfEmpty label="No active activities available" />
//             ) : (
//               <ActivityNameRail activityLoop={activityLoop} />
//             )}
//           </ContentSection>

//           {loading ? (
//             <ContentSection title="Explore by Activity">
//               <ShelfEmpty label="Loading added activities..." />
//             </ContentSection>
//           ) : data.groupedActivities.length === 0 ? (
//             <ContentSection title="Explore by Activity">
//               <ShelfEmpty label="No added activities available" />
//             </ContentSection>
//           ) : (
//             data.groupedActivities.map((group, groupIndex) => {
//               const groupKey = group._id || groupIndex
//               const items = group.items || []
//               const currentStart = groupedActivityIndexes[groupKey] || 0
//               const visibleItems = items.slice(
//                 currentStart,
//                 currentStart + posterCount
//               )
//               const canGoLeft = currentStart > 0
//               const canGoRight = currentStart + posterCount < items.length

//               return (
//                 <React.Fragment key={groupKey}>
//                   <ContentSection title={group.name} action="Explore">
//                     {items.length ? (
//                       <PosterRail
//                         groupKey={groupKey}
//                         items={items}
//                         visibleItems={visibleItems}
//                         canGoLeft={canGoLeft}
//                         canGoRight={canGoRight}
//                         handleGroupedLeft={handleGroupedLeft}
//                         handleGroupedRight={handleGroupedRight}
//                         onProtectedViewMore={handleProtectedViewMore}
//                       />
//                     ) : (
//                       <ShelfEmpty label="No active items under this activity" />
//                     )}
//                   </ContentSection>

//                   {groupIndex === 0 && data.aboutUsImage?.imageUrl && (
//                     <WideBanner
//                       title="About Us"
//                       subtitle="Know the story behind our premium travel experiences."
//                       imageUrl={data.aboutUsImage.imageUrl}
//                       onClick={() => navigate("/aboutus")}
//                     />
//                   )}

//                   {groupIndex === 1 && data.promotionImage?.imageUrl && (
//                     <WideBanner
//                       title="Promotion"
//                       subtitle="Explore the latest visibility campaigns and premium offers."
//                       imageUrl={data.promotionImage.imageUrl}
//                       onClick={() => navigate("/promotion")}
//                       alignRight
//                     />
//                   )}
//                 </React.Fragment>
//               )
//             })
//           )}

//           <ContentSection title="Reels" action="Watch">
//             {loading ? (
//               <ShelfEmpty label="Loading reels..." />
//             ) : data.reels.length === 0 ? (
//               <ShelfEmpty label="No active reels available" />
//             ) : (
//               <ReelPosterRail
//                 reels={data.reels}
//                 reelIndex={reelIndex}
//                 reelCount={reelCount}
//                 onLeft={handleReelLeft}
//                 onRight={handleReelRight}
//                 onOpen={openReel}
//               />
//             )}
//           </ContentSection>

//           <ContentSection title="Reviews" compact>
//             {loading ? (
//               <ShelfEmpty label="Loading reviews..." />
//             ) : reviewLoop.length === 0 ? (
//               <ShelfEmpty label="No active reviews available" />
//             ) : (
//               <ReviewRail reviewLoop={reviewLoop} />
//             )}
//           </ContentSection>
//         </main>
//       </div>

//       <style>{`
//         html { scroll-behavior: smooth; }

//         .home-ott-scroll {
//           -webkit-font-smoothing: antialiased;
//           text-rendering: geometricPrecision;
//         }

//         .home-ott-scroll * { -webkit-tap-highlight-color: transparent; }

//         .home-mobile-rail {
//           scrollbar-width: none;
//           -ms-overflow-style: none;
//           overscroll-behavior-x: contain;
//           scroll-snap-type: x mandatory;
//           -webkit-overflow-scrolling: touch;
//         }

//         .home-mobile-rail::-webkit-scrollbar {
//           display: none;
//         }

//         .home-mobile-rail-card {
//           scroll-snap-align: start;
//         }

//         .home-activity-name-marquee {
//           animation: homeActivityNameMarquee 24s linear infinite;
//           will-change: transform;
//         }

//         .home-review-marquee {
//           animation: homeReviewMarquee 36s linear infinite;
//           will-change: transform;
//         }

//         .home-activity-name-marquee:hover,
//         .home-review-marquee:hover {
//           animation-play-state: paused;
//         }

//         @keyframes homeActivityNameMarquee {
//           0% { transform: translateX(0); }
//           100% { transform: translateX(-33.3333%); }
//         }

//         @keyframes homeReviewMarquee {
//           0% { transform: translateX(0); }
//           100% { transform: translateX(-50%); }
//         }

//         .line-clamp-1{
//           display:-webkit-box;
//           -webkit-line-clamp:1;
//           -webkit-box-orient:vertical;
//           overflow:hidden;
//         }

//         .line-clamp-2{
//           display:-webkit-box;
//           -webkit-line-clamp:2;
//           -webkit-box-orient:vertical;
//           overflow:hidden;
//         }

//         .line-clamp-3{
//           display:-webkit-box;
//           -webkit-line-clamp:3;
//           -webkit-box-orient:vertical;
//           overflow:hidden;
//         }

//         @media (max-width: 640px) {
//           .home-activity-name-marquee { animation-duration: 30s; }
//           .home-review-marquee { animation-duration: 44s; }
//         }
//       `}</style>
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
//       <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#071250]/35 to-transparent" />
//     </div>
//   )
// }

// const HeroSection = ({
//   loading,
//   data,
//   activeVideo,
//   activeVideoIndex,
//   setActiveVideoIndex,
//   handlePrevVideo,
//   handleNextVideo,
// }) => {
//   return (
//     <motion.section
//       initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
//       animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
//       transition={{ duration: 0.62, ease: easeOutExpo }}
//       className="relative overflow-hidden border-b border-white/8 bg-black shadow-[0_28px_110px_rgba(0,0,0,0.55)]"
//     >
//       {loading ? (
//         <EmptyHero label="Loading featured video..." />
//       ) : !data.videos.length ? (
//         <EmptyHero label="No active videos available" />
//       ) : (
//         <div className="relative">
//           <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b from-black/60 to-transparent" />
//           <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[55%] bg-gradient-to-r from-black/88 via-black/45 to-transparent" />
//           <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[24%] bg-gradient-to-l from-black/50 to-transparent" />

//           <div className="relative h-[285px] overflow-hidden sm:h-[370px] lg:h-[470px] xl:h-[540px] 2xl:h-[590px]">
//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={activeVideo?._id || activeVideoIndex}
//                 initial={{ opacity: 0.25, scale: 1.025 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 exit={{ opacity: 0.1, scale: 0.99 }}
//                 transition={{ duration: 0.62, ease: easeOutExpo }}
//                 className="absolute inset-0"
//               >
//                 <motion.video
//                   src={activeVideo?.videoUrl}
//                   autoPlay
//                   muted
//                   loop
//                   playsInline
//                   controls
//                   className="h-full w-full object-cover"
//                   animate={{ scale: [1, 1.018, 1] }}
//                   transition={{
//                     duration: 18,
//                     repeat: Infinity,
//                     ease: "easeInOut",
//                   }}
//                 />
//                 <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/88 via-black/10 to-black/20" />
//               </motion.div>
//             </AnimatePresence>
//           </div>

//           <div className="absolute inset-0 z-20 flex items-end px-4 pb-16 sm:px-7 sm:pb-20 lg:px-10 lg:pb-24 xl:px-14">
//             <motion.div
//               initial={{ opacity: 0, x: -24, filter: "blur(8px)" }}
//               animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
//               transition={{ duration: 0.7, delay: 0.08, ease: easeOutExpo }}
//               className="max-w-3xl"
//             >
//               <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#dce6ff] shadow-[0_14px_40px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:text-[11px]">
//                 <Sparkles className="h-3.5 w-3.5 text-[#91a6ff]" />
//                 Featured Experience
//               </div>

//               <h1 className="mt-4 text-3xl font-semibold leading-[1.02] tracking-[-0.055em] text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.65)] sm:text-5xl lg:text-6xl xl:text-7xl">
//                 Premium travel stories with cinematic flow.
//               </h1>

//               <p className="mt-4 max-w-2xl text-sm leading-7 text-white/68 sm:text-base lg:text-lg">
//                 Explore curated experiences, activities, reels, and reviews in a
//                 compact premium platform-style interface.
//               </p>
//             </motion.div>
//           </div>

//           <div className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-between px-3 pb-3 sm:px-5 sm:pb-5 lg:px-8">
//             <div className="flex max-w-[58vw] items-center gap-2 overflow-hidden rounded-full border border-white/10 bg-black/38 px-3 py-2 shadow-[0_18px_54px_rgba(0,0,0,0.36)] backdrop-blur-2xl">
//               {data.videos.map((_, index) => (
//                 <button
//                   key={`video-dot-${index}`}
//                   onClick={() => setActiveVideoIndex(index)}
//                   className={`h-2 shrink-0 rounded-full transition-all duration-300 ${
//                     activeVideoIndex === index
//                       ? "w-8 bg-white shadow-[0_0_18px_rgba(255,255,255,0.38)]"
//                       : "w-2 bg-white/28 hover:bg-white/48"
//                   }`}
//                   aria-label={`Go to video ${index + 1}`}
//                 />
//               ))}
//             </div>

//             <div className="flex items-center gap-2">
//               <ArrowButton onClick={handlePrevVideo} direction="left" />
//               <ArrowButton onClick={handleNextVideo} direction="right" />
//             </div>
//           </div>
//         </div>
//       )}
//     </motion.section>
//   )
// }

// const ContentSection = ({ title, action, children, compact = false }) => {
//   return (
//     <motion.section
//       variants={softReveal}
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true, amount: 0.18 }}
//       className={`${compact ? "mb-7" : "mb-9"} ${
//         compact ? "sm:mb-8" : "sm:mb-10"
//       }`}
//     >
//       <div className="mb-3 flex items-center justify-between gap-4 px-1 sm:mb-4">
//         <h2 className="text-xl font-semibold tracking-[-0.03em] text-white sm:text-2xl lg:text-3xl">
//           {title}
//         </h2>
//         {action && (
//           <div className="hidden items-center gap-1 text-sm font-semibold text-white/54 sm:flex">
//             {action}
//             <ChevronRight className="h-4 w-4" />
//           </div>
//         )}
//       </div>
//       {children}
//     </motion.section>
//   )
// }

// const ActivityNameRail = ({ activityLoop }) => {
//   return (
//     <div className="relative overflow-hidden py-1">
//       <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#030305] to-transparent sm:w-16" />
//       <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#030305] to-transparent sm:w-16" />
//       <div className="home-activity-name-marquee flex w-max gap-3 sm:gap-4">
//         {activityLoop.map((item, index) => (
//           <motion.div
//             key={`${item._id || "activity"}-${index}`}
//             whileHover={{ y: -5, scale: 1.035 }}
//             className="group relative flex h-[102px] w-[140px] shrink-0 items-center justify-center overflow-hidden rounded-[12px] border border-white/8 bg-[linear-gradient(145deg,#111c66,#081039_58%,#050816)] shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)] sm:h-[122px] sm:w-[172px] lg:h-[138px] lg:w-[205px]"
//           >
//             <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(82,104,255,0.30),transparent_36%),linear-gradient(160deg,transparent_0%,rgba(255,255,255,0.06)_42%,transparent_62%)]" />
//             <div className="pointer-events-none absolute -left-10 top-1/2 h-px w-[120%] rotate-[12deg] bg-gradient-to-r from-transparent via-[#ff3e8a]/45 to-transparent" />
//             <div className="pointer-events-none absolute left-0 right-0 top-0 h-1/2 bg-gradient-to-b from-white/8 to-transparent" />
//             <h3 className="relative px-3 text-center text-sm font-black uppercase tracking-wide text-white drop-shadow-[0_5px_14px_rgba(0,0,0,0.6)] sm:text-base lg:text-lg">
//               {item.name}
//             </h3>
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   )
// }

// const PosterRail = ({
//   groupKey,
//   items,
//   visibleItems,
//   canGoLeft,
//   canGoRight,
//   handleGroupedLeft,
//   handleGroupedRight,
//   onProtectedViewMore,
// }) => {
//   return (
//     <div className="relative overflow-hidden sm:overflow-hidden">
//       <RailButton
//         direction="left"
//         onClick={() => handleGroupedLeft(groupKey)}
//         disabled={!canGoLeft}
//       />
//       <RailButton
//         direction="right"
//         onClick={() => handleGroupedRight(groupKey, items.length)}
//         disabled={!canGoRight}
//       />

//       <div className="home-mobile-rail flex gap-3 overflow-x-auto overflow-y-hidden pr-[28vw] sm:hidden">
//         {items.map((item) => (
//           <motion.button
//             key={`mobile-${item._id}`}
//             type="button"
//             whileTap={{ scale: 0.98 }}
//             onClick={() => onProtectedViewMore(item._id)}
//             className="home-mobile-rail-card group relative h-[255px] w-[72vw] max-w-[300px] shrink-0 overflow-hidden rounded-[12px] bg-[#111] text-left shadow-[0_18px_44px_rgba(0,0,0,0.45)]"
//           >
//             <img
//               src={item.primaryImage}
//               alt={item.name}
//               className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"
//             />

//             <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/8 to-transparent opacity-95" />

//             <div className="absolute inset-x-0 bottom-0 p-3">
//               <h3 className="line-clamp-2 text-sm font-bold leading-tight text-white">
//                 {item.name}
//               </h3>

//               <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white/72 backdrop-blur-xl">
//                 View More
//                 <ArrowUpRight className="h-3 w-3" />
//               </div>
//             </div>
//           </motion.button>
//         ))}
//       </div>

//       <div className="hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
//         {visibleItems.map((item) => (
//           <motion.button
//             key={item._id}
//             type="button"
//             whileHover={{ y: -7, scale: 1.025 }}
//             whileTap={{ scale: 0.98 }}
//             onClick={() => onProtectedViewMore(item._id)}
//             className="group relative overflow-hidden rounded-[12px] bg-[#111] text-left shadow-[0_18px_44px_rgba(0,0,0,0.45)] sm:h-[270px] lg:h-[295px] xl:h-[320px]"
//           >
//             <img
//               src={item.primaryImage}
//               alt={item.name}
//               className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"
//             />

//             <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/8 to-transparent opacity-95" />

//             <div className="absolute inset-x-0 bottom-0 p-4">
//               <h3 className="line-clamp-2 text-base font-bold leading-tight text-white">
//                 {item.name}
//               </h3>

//               <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white/72 backdrop-blur-xl">
//                 View More
//                 <ArrowUpRight className="h-3 w-3" />
//               </div>
//             </div>
//           </motion.button>
//         ))}
//       </div>
//     </div>
//   )
// }

// const WideBanner = ({
//   title,
//   subtitle,
//   imageUrl,
//   onClick,
//   alignRight = false,
// }) => {
//   return (
//     <motion.section
//       variants={softReveal}
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true, amount: 0.24 }}
//       className="mb-9 px-0 sm:mb-10"
//     >
//       <motion.button
//         type="button"
//         onClick={onClick}
//         whileHover={{ y: -4, scale: 1.006 }}
//         whileTap={{ scale: 0.99 }}
//         className="group relative h-[150px] w-full overflow-hidden rounded-[16px] bg-black text-left shadow-[0_28px_70px_rgba(0,0,0,0.45)] sm:h-[190px] lg:h-[235px] xl:h-[255px]"
//       >
//         <img
//           src={imageUrl}
//           alt={title}
//           className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
//         />
//         <div className="absolute inset-0 bg-gradient-to-r from-black/82 via-black/30 to-transparent" />
//         <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
//         <div
//           className={`absolute inset-0 flex items-end p-5 sm:p-7 lg:p-9 ${
//             alignRight ? "justify-end text-right" : "justify-start text-left"
//           }`}
//         >
//           <div className="max-w-xl">
//             <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[11px] font-black uppercase tracking-[0.14em] text-black shadow-[0_12px_34px_rgba(0,0,0,0.28)]">
//               <Crown className="h-3.5 w-3.5" />
//               {title}
//             </div>
//             <h3 className="mt-3 text-2xl font-black uppercase tracking-[-0.04em] text-white drop-shadow-[0_8px_24px_rgba(0,0,0,0.65)] sm:text-4xl lg:text-5xl">
//               {title}
//             </h3>
//             <p className="mt-2 line-clamp-2 text-sm leading-6 text-white/74 sm:text-base">
//               {subtitle}
//             </p>
//           </div>
//         </div>
//       </motion.button>
//     </motion.section>
//   )
// }

// const ReelPosterRail = ({
//   reels,
//   reelIndex,
//   reelCount,
//   onLeft,
//   onRight,
//   onOpen,
// }) => {
//   const visibleReels = reels.slice(reelIndex, reelIndex + reelCount)
//   const canGoLeft = reelIndex > 0
//   const canGoRight = reelIndex + reelCount < reels.length

//   return (
//     <div className="relative overflow-hidden">
//       <RailButton direction="left" onClick={onLeft} disabled={!canGoLeft} />
//       <RailButton direction="right" onClick={onRight} disabled={!canGoRight} />

//       <div className="home-mobile-rail flex gap-2 overflow-x-auto overflow-y-hidden pr-[28vw] sm:hidden">
//         {reels.map((item, index) => (
//           <motion.button
//             key={`mobile-reel-${item._id || "reel"}-${index}`}
//             type="button"
//             onClick={() => onOpen(item, index)}
//             whileTap={{ scale: 0.98 }}
//             className="home-mobile-rail-card group relative aspect-[9/16] w-[70vw] max-w-[230px] shrink-0 overflow-hidden rounded-[12px] bg-[#111] text-left shadow-[0_18px_44px_rgba(0,0,0,0.45)]"
//           >
//             <video
//               src={item.videoUrl}
//               muted
//               playsInline
//               preload="metadata"
//               className="h-full w-full object-cover brightness-[0.82] transition duration-700 group-hover:scale-[1.045]"
//             />

//             <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-black/25" />

//             <div className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-black shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
//               <Play className="ml-0.5 h-4 w-4 fill-black" />
//             </div>

//             <div className="absolute inset-x-0 bottom-0 p-3">
//               <div className="line-clamp-1 text-sm font-bold text-white">
//                 {item.title || item.name || "Reel"}
//               </div>
//             </div>
//           </motion.button>
//         ))}
//       </div>

//       <div className="hidden gap-3 sm:grid sm:grid-cols-2 sm:justify-items-center lg:grid-cols-3 xl:grid-cols-5">
//         {visibleReels.map((item, index) => {
//           const originalIndex = reelIndex + index

//           return (
//             <motion.button
//               key={`${item._id || "reel"}-${originalIndex}`}
//               type="button"
//               onClick={() => onOpen(item, originalIndex)}
//               whileHover={{ y: -6, scale: 1.018 }}
//               whileTap={{ scale: 0.98 }}
//               className="group relative aspect-[9/16] w-full max-w-[220px] overflow-hidden rounded-[12px] bg-[#111] text-left shadow-[0_18px_44px_rgba(0,0,0,0.45)] lg:max-w-[235px] xl:max-w-[245px]"
//             >
//               <video
//                 src={item.videoUrl}
//                 muted
//                 playsInline
//                 preload="metadata"
//                 className="h-full w-full object-cover brightness-[0.82] transition duration-700 group-hover:scale-[1.045]"
//               />

//               <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-black/25" />

//               <div className="absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
//                 <Play className="ml-0.5 h-5 w-5 fill-black" />
//               </div>

//               <div className="absolute inset-x-0 bottom-0 p-3">
//                 <div className="line-clamp-1 text-sm font-bold text-white">
//                   {item.title || item.name || "Reel"}
//                 </div>
//               </div>
//             </motion.button>
//           )
//         })}
//       </div>
//     </div>
//   )
// }

// const ReviewRail = ({ reviewLoop }) => {
//   return (
//     <div className="relative overflow-hidden py-1">
//       <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#030305] to-transparent sm:w-16" />
//       <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#030305] to-transparent sm:w-16" />
//       <div className="home-review-marquee flex w-max gap-3 sm:gap-4">
//         {reviewLoop.map((item, index) => (
//           <motion.div
//             key={`${item._id || "review"}-${index}`}
//             whileHover={{ y: -6, scale: 1.018 }}
//             className="w-[260px] shrink-0 rounded-[14px] border border-white/8 bg-[linear-gradient(145deg,rgba(18,25,58,0.96),rgba(5,6,12,0.98))] p-4 shadow-[0_18px_50px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.06)] sm:w-[315px] lg:w-[360px]"
//           >
//             <div className="flex items-start gap-3">
//               <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-xl">
//                 <Quote className="h-4 w-4" />
//               </div>
//               <div className="min-w-0">
//                 <h3 className="line-clamp-1 text-sm font-bold text-white sm:text-base">
//                   {item.name}
//                 </h3>
//                 <p className="mt-1 line-clamp-1 text-xs text-white/45 sm:text-sm">
//                   {item.designation}
//                 </p>
//               </div>
//             </div>
//             <p className="mt-4 line-clamp-3 text-sm leading-7 text-white/66">
//               {item.reviewText}
//             </p>
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   )
// }

// const RailButton = ({ direction, onClick, disabled }) => {
//   const Icon = direction === "left" ? ChevronLeft : ChevronRight
//   const position = direction === "left" ? "left-1" : "right-1"

//   return (
//     <motion.button
//       type="button"
//       onClick={onClick}
//       disabled={disabled}
//       whileHover={disabled ? undefined : { scale: 1.06 }}
//       whileTap={disabled ? undefined : { scale: 0.96 }}
//       className={`absolute ${position} top-1/2 z-20 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/70 text-white shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl transition hover:bg-black/86 disabled:pointer-events-none disabled:opacity-0 sm:flex sm:h-10 sm:w-10 lg:h-11 lg:w-11`}
//     >
//       <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
//     </motion.button>
//   )
// }

// const ArrowButton = ({ onClick, direction = "right", disabled = false }) => {
//   const Icon = direction === "left" ? ChevronLeft : ChevronRight

//   return (
//     <motion.button
//       whileHover={disabled ? undefined : { y: -2, scale: 1.04 }}
//       whileTap={disabled ? undefined : { scale: 0.97 }}
//       onClick={onClick}
//       disabled={disabled}
//       className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/38 text-white shadow-[0_16px_40px_rgba(0,0,0,0.34)] backdrop-blur-2xl transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35 sm:h-11 sm:w-11"
//     >
//       <Icon className="h-4 w-4" />
//     </motion.button>
//   )
// }

// const EmptyHero = ({ label }) => {
//   return (
//     <div className="flex min-h-[285px] items-center justify-center text-center text-white/45 sm:min-h-[370px] lg:min-h-[470px]">
//       {label}
//     </div>
//   )
// }

// const ShelfEmpty = ({ label }) => {
//   return (
//     <div className="rounded-[14px] border border-dashed border-white/10 bg-white/5 px-4 py-8 text-center text-white/45 shadow-[0_18px_50px_rgba(0,0,0,0.26)] backdrop-blur-2xl">
//       {label}
//     </div>
//   )
// }

// export default Home




import React, { useEffect, useMemo, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useNavigate } from "react-router-dom"
import {
  ChevronLeft,
  ChevronRight,
  Quote,
  Sparkles,
  Crown,
  Play,
  ArrowUpRight,
} from "lucide-react"
import api from "../api/api"
import { useAuth } from "../context/AuthContext"

const easeOutExpo = [0.16, 1, 0.3, 1]

const softReveal = {
  hidden: { opacity: 0, y: 24, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: easeOutExpo },
  },
}

const getResponsiveCounts = () => {
  if (typeof window === "undefined") {
    return { posterCount: 5, reelCount: 5 }
  }

  const width = window.innerWidth

  if (width < 640) {
    return { posterCount: 2, reelCount: 2 }
  }

  return { posterCount: 5, reelCount: 5 }
}

const Home = () => {
  const navigate = useNavigate()
  const { isAuthenticated, role } = useAuth()

  const [data, setData] = useState({
    videos: [],
    activities: [],
    groupedActivities: [],
    reels: [],
    reviews: [],
    aboutUsImage: null,
    promotionImage: null,
  })
  const [loading, setLoading] = useState(true)
  const [activeVideoIndex, setActiveVideoIndex] = useState(0)
  const [groupedActivityIndexes, setGroupedActivityIndexes] = useState({})
  const [reelIndex, setReelIndex] = useState(0)
  const [responsiveCounts, setResponsiveCounts] = useState(getResponsiveCounts)

  const posterCount = responsiveCounts.posterCount
  const reelCount = responsiveCounts.reelCount

  useEffect(() => {
    const handleResize = () => {
      setResponsiveCounts(getResponsiveCounts())
    }

    handleResize()
    window.addEventListener("resize", handleResize)

    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    setGroupedActivityIndexes((prev) => {
      const next = { ...prev }

      Object.keys(next).forEach((key) => {
        const group = data.groupedActivities.find(
          (item, index) => String(item._id || index) === String(key)
        )

        if (!group) return

        const maxStart = Math.max((group.items || []).length - posterCount, 0)
        next[key] = Math.min(next[key] || 0, maxStart)
      })

      return next
    })
  }, [posterCount, data.groupedActivities])

  useEffect(() => {
    const maxStart = Math.max(data.reels.length - reelCount, 0)
    setReelIndex((prev) => Math.min(prev, maxStart))
  }, [reelCount, data.reels.length])

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true)
        const res = await api.get("/public/home")
        if (res.data.success) {
          const payload =
            res.data.data || {
              videos: [],
              activities: [],
              groupedActivities: [],
              reels: [],
              reviews: [],
              aboutUsImage: null,
              promotionImage: null,
            }

          setData(payload)

          const initialIndexes = {}
          ;(payload.groupedActivities || []).forEach((group, index) => {
            initialIndexes[group._id || index] = 0
          })
          setGroupedActivityIndexes(initialIndexes)
        }
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }

    fetchHomeData()
  }, [])

  useEffect(() => {
    if (!data.videos.length) return

    const interval = setInterval(() => {
      setActiveVideoIndex((prev) => (prev + 1) % data.videos.length)
    }, 5500)

    return () => clearInterval(interval)
  }, [data.videos])

  useEffect(() => {
    setReelIndex(0)
  }, [data.reels])

  const activityLoop = useMemo(() => {
    return data.activities?.length
      ? [...data.activities, ...data.activities, ...data.activities]
      : []
  }, [data.activities])

  const reviewLoop = useMemo(() => {
    return data.reviews?.length ? [...data.reviews, ...data.reviews] : []
  }, [data.reviews])

  const activeVideo = data.videos[activeVideoIndex]

  const handlePrevVideo = () => {
    if (!data.videos.length) return
    setActiveVideoIndex((prev) =>
      prev === 0 ? data.videos.length - 1 : prev - 1
    )
  }

  const handleNextVideo = () => {
    if (!data.videos.length) return
    setActiveVideoIndex((prev) => (prev + 1) % data.videos.length)
  }

  const handleGroupedLeft = (groupKey) => {
    setGroupedActivityIndexes((prev) => ({
      ...prev,
      [groupKey]: Math.max((prev[groupKey] || 0) - 1, 0),
    }))
  }

  const handleGroupedRight = (groupKey, itemsLength) => {
    const maxStart = Math.max(itemsLength - posterCount, 0)
    setGroupedActivityIndexes((prev) => ({
      ...prev,
      [groupKey]: Math.min((prev[groupKey] || 0) + 1, maxStart),
    }))
  }

  const handleReelLeft = () => {
    if (!data.reels.length) return
    setReelIndex((prev) => Math.max(prev - 1, 0))
  }

  const handleReelRight = () => {
    if (!data.reels.length) return
    const maxStart = Math.max(data.reels.length - reelCount, 0)
    setReelIndex((prev) => Math.min(prev + 1, maxStart))
  }

  const handleProtectedViewMore = (itemId) => {
    if (isAuthenticated && role === "client") {
      navigate(`/complete-detail/${itemId}`)
      return
    }

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    })

    window.dispatchEvent(new Event("highlight-auth-buttons"))
  }

  const openReel = (item, index) => {
    navigate(`/reels/${item._id || index}`, {
      state: {
        reel: item,
        reels: data.reels,
        index,
      },
    })
  }

  return (
    <div className="home-ott-scroll min-h-screen overflow-x-hidden bg-[#030305] text-white selection:bg-[#1234ff]/30 selection:text-white">
      <PageBackground />

      <div className="relative z-10 w-full">
        <HeroSection
          loading={loading}
          data={data}
          activeVideo={activeVideo}
          activeVideoIndex={activeVideoIndex}
          setActiveVideoIndex={setActiveVideoIndex}
          handlePrevVideo={handlePrevVideo}
          handleNextVideo={handleNextVideo}
        />

        <main className="mx-auto w-full max-w-[1780px] px-3 pb-12 pt-7 sm:px-5 lg:px-7 xl:px-10">
          <motion.section
            variants={softReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            className="mx-auto mb-7 max-w-4xl text-center sm:mb-9 lg:mb-10"
          >
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#dbe6ff] shadow-[0_16px_50px_rgba(0,0,0,0.28)] backdrop-blur-2xl">
              <Sparkles className="h-3.5 w-3.5 text-[#92a7ff]" />
              Scroll Crafted Experience
            </div>
            <h2 className="mt-4 text-2xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
              Explore Our Events, Workshops & Collaboration Opportunities.
            </h2>
            {/* <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-white/58 sm:text-base">
              Browse our completed events and workshops, discover sponsorship opportunities, watch reels, read client reviews, and book a slot to connect with our team.
            </p> */}
          </motion.section>

          <ContentSection title="Activities" compact>
            {loading ? (
              <ShelfEmpty label="Loading activities..." />
            ) : activityLoop.length === 0 ? (
              <ShelfEmpty label="No active activities available" />
            ) : (
              <ActivityNameRail activityLoop={activityLoop} />
            )}
          </ContentSection>

          {loading ? (
            <ContentSection title="Explore by Activity">
              <ShelfEmpty label="Loading added activities..." />
            </ContentSection>
          ) : data.groupedActivities.length === 0 ? (
            <ContentSection title="Explore by Activity">
              <ShelfEmpty label="No added activities available" />
            </ContentSection>
          ) : (
            data.groupedActivities.map((group, groupIndex) => {
              const groupKey = group._id || groupIndex
              const items = group.items || []
              const currentStart = groupedActivityIndexes[groupKey] || 0
              const visibleItems = items.slice(
                currentStart,
                currentStart + posterCount
              )
              const canGoLeft = currentStart > 0
              const canGoRight = currentStart + posterCount < items.length

              return (
                <React.Fragment key={groupKey}>
                  <ContentSection title={group.name} action="Explore">
                    {items.length ? (
                      <PosterRail
                        groupKey={groupKey}
                        items={items}
                        visibleItems={visibleItems}
                        canGoLeft={canGoLeft}
                        canGoRight={canGoRight}
                        handleGroupedLeft={handleGroupedLeft}
                        handleGroupedRight={handleGroupedRight}
                        onProtectedViewMore={handleProtectedViewMore}
                      />
                    ) : (
                      <ShelfEmpty label="No active items under this activity" />
                    )}
                  </ContentSection>

                  {groupIndex === 0 && data.aboutUsImage?.imageUrl && (
                    <WideBanner
                      title="About Us"
                      subtitle="Know the story behind our premium travel experiences."
                      imageUrl={data.aboutUsImage.imageUrl}
                      onClick={() => navigate("/aboutus")}
                    />
                  )}

                  {groupIndex === 1 && data.promotionImage?.imageUrl && (
                    <WideBanner
                      title="Promotion"
                      subtitle="Explore the latest visibility campaigns and premium offers."
                      imageUrl={data.promotionImage.imageUrl}
                      onClick={() => navigate("/promotion")}
                      alignRight
                    />
                  )}
                </React.Fragment>
              )
            })
          )}

          <ContentSection title="Reels" action="Watch">
            {loading ? (
              <ShelfEmpty label="Loading reels..." />
            ) : data.reels.length === 0 ? (
              <ShelfEmpty label="No active reels available" />
            ) : (
              <ReelPosterRail
                reels={data.reels}
                reelIndex={reelIndex}
                reelCount={reelCount}
                onLeft={handleReelLeft}
                onRight={handleReelRight}
                onOpen={openReel}
              />
            )}
          </ContentSection>

          <ContentSection title="Reviews" compact>
            {loading ? (
              <ShelfEmpty label="Loading reviews..." />
            ) : reviewLoop.length === 0 ? (
              <ShelfEmpty label="No active reviews available" />
            ) : (
              <ReviewRail reviewLoop={reviewLoop} />
            )}
          </ContentSection>
        </main>
      </div>

      <style>{`
        html { scroll-behavior: smooth; }

        .home-ott-scroll {
          -webkit-font-smoothing: antialiased;
          text-rendering: geometricPrecision;
        }

        .home-ott-scroll * { -webkit-tap-highlight-color: transparent; }

        .home-mobile-rail {
          scrollbar-width: none;
          -ms-overflow-style: none;
          overscroll-behavior-x: contain;
          scroll-snap-type: x proximity;
          -webkit-overflow-scrolling: touch;
        }

        .home-mobile-rail::-webkit-scrollbar {
          display: none;
        }

        .home-mobile-rail-card {
          scroll-snap-align: start;
        }

        .home-activity-name-marquee {
          animation: homeActivityNameMarquee 24s linear infinite;
          will-change: transform;
        }

        .home-review-marquee {
          animation: homeReviewMarquee 36s linear infinite;
          will-change: transform;
        }

        .home-activity-name-marquee:hover,
        .home-review-marquee:hover {
          animation-play-state: paused;
        }

        @keyframes homeActivityNameMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.3333%); }
        }

        @keyframes homeReviewMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .line-clamp-1{
          display:-webkit-box;
          -webkit-line-clamp:1;
          -webkit-box-orient:vertical;
          overflow:hidden;
        }

        .line-clamp-2{
          display:-webkit-box;
          -webkit-line-clamp:2;
          -webkit-box-orient:vertical;
          overflow:hidden;
        }

        .line-clamp-3{
          display:-webkit-box;
          -webkit-line-clamp:3;
          -webkit-box-orient:vertical;
          overflow:hidden;
        }

        @media (max-width: 640px) {
          .home-activity-name-marquee { animation-duration: 30s; }
          .home-review-marquee { animation-duration: 44s; }
        }
      `}</style>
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

const HeroSection = ({
  loading,
  data,
  activeVideo,
  activeVideoIndex,
  setActiveVideoIndex,
  handlePrevVideo,
  handleNextVideo,
}) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.62, ease: easeOutExpo }}
      className="relative overflow-hidden border-b border-white/8 bg-black shadow-[0_28px_110px_rgba(0,0,0,0.55)]"
    >
      {loading ? (
        <EmptyHero label="Loading featured video..." />
      ) : !data.videos.length ? (
        <EmptyHero label="No active videos available" />
      ) : (
        <div className="relative">
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b from-black/60 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[55%] bg-gradient-to-r from-black/88 via-black/45 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[24%] bg-gradient-to-l from-black/50 to-transparent" />

          <div className="relative h-[285px] overflow-hidden sm:h-[370px] lg:h-[470px] xl:h-[540px] 2xl:h-[590px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeVideo?._id || activeVideoIndex}
                initial={{ opacity: 0.25, scale: 1.025 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.1, scale: 0.99 }}
                transition={{ duration: 0.62, ease: easeOutExpo }}
                className="absolute inset-0"
              >
                <motion.video
                  src={activeVideo?.videoUrl}
                  autoPlay
                  muted
                  loop
                  playsInline
                  controls
                  className="h-full w-full object-cover"
                  animate={{ scale: [1, 1.018, 1] }}
                  transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/88 via-black/10 to-black/20" />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="absolute inset-0 z-20 flex items-end px-4 pb-16 sm:px-7 sm:pb-20 lg:px-10 lg:pb-24 xl:px-14">
            <motion.div
              initial={{ opacity: 0, x: -24, filter: "blur(8px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.08, ease: easeOutExpo }}
              className="max-w-3xl"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/8 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#dce6ff] shadow-[0_14px_40px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:text-[11px]">
                <Sparkles className="h-3.5 w-3.5 text-[#91a6ff]" />
                Featured Experience
              </div>

              <h1 className="mt-4 text-xl font-semibold leading-[1.02] tracking-[-0.055em] text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.65)] sm:text-xl lg:text-xl xl:text-xl">
                Discover Events, Workshops & Brand Experiences.
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/68 sm:text-base lg:text-lg">
                Explore our conducted events and workshops, view complete details, and book a slot to connect with our team for sponsorship and collaboration opportunities.
              </p>
            </motion.div>
          </div>

          <div className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-between px-3 pb-3 sm:px-5 sm:pb-5 lg:px-8">
            <div className="flex max-w-[58vw] items-center gap-2 overflow-hidden rounded-full border border-white/10 bg-black/38 px-3 py-2 shadow-[0_18px_54px_rgba(0,0,0,0.36)] backdrop-blur-2xl">
              {data.videos.map((_, index) => (
                <button
                  key={`video-dot-${index}`}
                  onClick={() => setActiveVideoIndex(index)}
                  className={`h-2 shrink-0 rounded-full transition-all duration-300 ${
                    activeVideoIndex === index
                      ? "w-8 bg-white shadow-[0_0_18px_rgba(255,255,255,0.38)]"
                      : "w-2 bg-white/28 hover:bg-white/48"
                  }`}
                  aria-label={`Go to video ${index + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <ArrowButton onClick={handlePrevVideo} direction="left" />
              <ArrowButton onClick={handleNextVideo} direction="right" />
            </div>
          </div>
        </div>
      )}
    </motion.section>
  )
}

const ContentSection = ({ title, action, children, compact = false }) => {
  return (
    <motion.section
      variants={softReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      className={`${compact ? "mb-7" : "mb-9"} ${
        compact ? "sm:mb-8" : "sm:mb-10"
      }`}
    >
      <div className="mb-3 flex items-center justify-between gap-4 px-1 sm:mb-4">
        <h2 className="text-xl font-semibold tracking-[-0.03em] text-white sm:text-2xl lg:text-3xl">
          {title}
        </h2>
        {action && (
          <div className="hidden items-center gap-1 text-sm font-semibold text-white/54 sm:flex">
            {action}
            <ChevronRight className="h-4 w-4" />
          </div>
        )}
      </div>
      {children}
    </motion.section>
  )
}

const ActivityNameRail = ({ activityLoop }) => {
  return (
    <div className="relative overflow-hidden py-1">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#030305] to-transparent sm:w-16" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#030305] to-transparent sm:w-16" />
      <div className="home-activity-name-marquee flex w-max gap-3 sm:gap-4">
        {activityLoop.map((item, index) => (
          <motion.div
            key={`${item._id || "activity"}-${index}`}
            whileHover={{ y: -5, scale: 1.035 }}
            className="group relative flex h-[102px] w-[140px] shrink-0 items-center justify-center overflow-hidden rounded-[12px] border border-white/8 bg-[linear-gradient(145deg,#111c66,#081039_58%,#050816)] shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)] sm:h-[122px] sm:w-[172px] lg:h-[138px] lg:w-[205px]"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(82,104,255,0.30),transparent_36%),linear-gradient(160deg,transparent_0%,rgba(255,255,255,0.06)_42%,transparent_62%)]" />
            <div className="pointer-events-none absolute -left-10 top-1/2 h-px w-[120%] rotate-[12deg] bg-gradient-to-r from-transparent via-[#ff3e8a]/45 to-transparent" />
            <div className="pointer-events-none absolute left-0 right-0 top-0 h-1/2 bg-gradient-to-b from-white/8 to-transparent" />
            <h3 className="relative px-3 text-center text-sm font-black uppercase tracking-wide text-white drop-shadow-[0_5px_14px_rgba(0,0,0,0.6)] sm:text-base lg:text-lg">
              {item.name}
            </h3>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

const PosterRail = ({
  groupKey,
  items,
  visibleItems,
  canGoLeft,
  canGoRight,
  handleGroupedLeft,
  handleGroupedRight,
  onProtectedViewMore,
}) => {
  return (
    <div className="relative overflow-hidden">
      <RailButton
        direction="left"
        onClick={() => handleGroupedLeft(groupKey)}
        disabled={!canGoLeft}
      />
      <RailButton
        direction="right"
        onClick={() => handleGroupedRight(groupKey, items.length)}
        disabled={!canGoRight}
      />

      <div className="home-mobile-rail -mx-3 flex gap-2 overflow-x-auto overflow-y-hidden px-3 pr-[18vw] sm:hidden">
        {items.map((item) => (
          <motion.button
            key={`mobile-${item._id}`}
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={() => onProtectedViewMore(item._id)}
            className="home-mobile-rail-card group relative h-[178px] w-[43vw] shrink-0 overflow-hidden rounded-[12px] bg-[#111] text-left shadow-[0_18px_44px_rgba(0,0,0,0.45)]"
          >
            <img
              src={item.primaryImage}
              alt={item.name}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/8 to-transparent opacity-95" />

            <div className="absolute inset-x-0 bottom-0 p-2.5">
              <h3 className="line-clamp-2 text-xs font-bold leading-tight text-white">
                {item.name}
              </h3>

              <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white/72 backdrop-blur-xl">
                View More
                <ArrowUpRight className="h-3 w-3" />
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <div className="hidden gap-4 sm:grid sm:grid-cols-5">
        {visibleItems.map((item) => (
          <motion.button
            key={item._id}
            type="button"
            whileHover={{ y: -7, scale: 1.025 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onProtectedViewMore(item._id)}
            className="group relative overflow-hidden rounded-[12px] bg-[#111] text-left shadow-[0_18px_44px_rgba(0,0,0,0.45)] sm:h-[320px]"
          >
            <img
              src={item.primaryImage}
              alt={item.name}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/8 to-transparent opacity-95" />

            <div className="absolute inset-x-0 bottom-0 p-4">
              <h3 className="line-clamp-2 text-base font-bold leading-tight text-white">
                {item.name}
              </h3>

              <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white/72 backdrop-blur-xl">
                View More
                <ArrowUpRight className="h-3 w-3" />
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

const WideBanner = ({
  title,
  subtitle,
  imageUrl,
  onClick,
  alignRight = false,
}) => {
  return (
    <motion.section
      variants={softReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.24 }}
      className="mb-9 px-0 sm:mb-10"
    >
      <motion.button
        type="button"
        onClick={onClick}
        whileHover={{ y: -4, scale: 1.006 }}
        whileTap={{ scale: 0.99 }}
        className="group relative h-[150px] w-full overflow-hidden rounded-[16px] bg-black text-left shadow-[0_28px_70px_rgba(0,0,0,0.45)] sm:h-[255px]"
      >
        <img
          src={imageUrl}
          alt={title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/82 via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />
        <div
          className={`absolute inset-0 flex items-end p-5 sm:p-9 ${
            alignRight ? "justify-end text-right" : "justify-start text-left"
          }`}
        >
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[11px] font-black uppercase tracking-[0.14em] text-black shadow-[0_12px_34px_rgba(0,0,0,0.28)]">
              <Crown className="h-3.5 w-3.5" />
              {title}
            </div>
            <h3 className="mt-3 text-2xl font-black uppercase tracking-[-0.04em] text-white drop-shadow-[0_8px_24px_rgba(0,0,0,0.65)] sm:text-5xl">
              {title}
            </h3>
            <p className="mt-2 line-clamp-2 text-sm leading-6 text-white/74 sm:text-base">
              {subtitle}
            </p>
          </div>
        </div>
      </motion.button>
    </motion.section>
  )
}

const ReelPosterRail = ({
  reels,
  reelIndex,
  reelCount,
  onLeft,
  onRight,
  onOpen,
}) => {
  const visibleReels = reels.slice(reelIndex, reelIndex + reelCount)
  const canGoLeft = reelIndex > 0
  const canGoRight = reelIndex + reelCount < reels.length

  return (
    <div className="relative overflow-hidden">
      <RailButton direction="left" onClick={onLeft} disabled={!canGoLeft} />
      <RailButton direction="right" onClick={onRight} disabled={!canGoRight} />

      <div className="home-mobile-rail flex gap-2 overflow-x-auto overflow-y-hidden pr-[28vw] sm:hidden">
        {reels.map((item, index) => (
          <motion.button
            key={`mobile-reel-${item._id || "reel"}-${index}`}
            type="button"
            onClick={() => onOpen(item, index)}
            whileTap={{ scale: 0.98 }}
            className="home-mobile-rail-card group relative aspect-[9/16] w-[70vw] max-w-[230px] shrink-0 overflow-hidden rounded-[12px] bg-[#111] text-left shadow-[0_18px_44px_rgba(0,0,0,0.45)]"
          >
            <video
              src={item.videoUrl}
              muted
              playsInline
              preload="metadata"
              className="h-full w-full object-cover brightness-[0.82] transition duration-700 group-hover:scale-[1.045]"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-black/25" />

            <div className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-black shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
              <Play className="ml-0.5 h-4 w-4 fill-black" />
            </div>

            <div className="absolute inset-x-0 bottom-0 p-3">
              <div className="line-clamp-1 text-sm font-bold text-white">
                {item.title || item.name || "Reel"}
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <div className="hidden gap-3 sm:grid sm:grid-cols-5 sm:justify-items-center">
        {visibleReels.map((item, index) => {
          const originalIndex = reelIndex + index

          return (
            <motion.button
              key={`${item._id || "reel"}-${originalIndex}`}
              type="button"
              onClick={() => onOpen(item, originalIndex)}
              whileHover={{ y: -6, scale: 1.018 }}
              whileTap={{ scale: 0.98 }}
              className="group relative aspect-[9/16] w-full max-w-[245px] overflow-hidden rounded-[12px] bg-[#111] text-left shadow-[0_18px_44px_rgba(0,0,0,0.45)]"
            >
              <video
                src={item.videoUrl}
                muted
                playsInline
                preload="metadata"
                className="h-full w-full object-cover brightness-[0.82] transition duration-700 group-hover:scale-[1.045]"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-black/25" />

              <div className="absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
                <Play className="ml-0.5 h-5 w-5 fill-black" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-3">
                <div className="line-clamp-1 text-sm font-bold text-white">
                  {item.title || item.name || "Reel"}
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

const ReviewRail = ({ reviewLoop }) => {
  return (
    <div className="relative overflow-hidden py-1">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#030305] to-transparent sm:w-16" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#030305] to-transparent sm:w-16" />

      <div className="home-mobile-rail -mx-3 flex gap-2 overflow-x-auto overflow-y-hidden px-3 pr-[18vw] sm:hidden">
        {reviewLoop.map((item, index) => (
          <motion.div
            key={`mobile-review-${item._id || "review"}-${index}`}
            whileTap={{ scale: 0.98 }}
            className="home-mobile-rail-card w-[43vw] shrink-0 rounded-[14px] border border-white/8 bg-[linear-gradient(145deg,rgba(18,25,58,0.96),rgba(5,6,12,0.98))] p-3 shadow-[0_18px_50px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.06)]"
          >
            <div className="flex items-start gap-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-xl">
                <Quote className="h-3.5 w-3.5" />
              </div>
              <div className="min-w-0">
                <h3 className="line-clamp-1 text-xs font-bold text-white">
                  {item.name}
                </h3>
                <p className="mt-1 line-clamp-1 text-[11px] text-white/45">
                  {item.designation}
                </p>
              </div>
            </div>
            <p className="mt-3 line-clamp-3 text-xs leading-6 text-white/66">
              {item.reviewText}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="home-review-marquee hidden w-max gap-4 sm:flex">
        {reviewLoop.map((item, index) => (
          <motion.div
            key={`${item._id || "review"}-${index}`}
            whileHover={{ y: -6, scale: 1.018 }}
            className="w-[360px] shrink-0 rounded-[14px] border border-white/8 bg-[linear-gradient(145deg,rgba(18,25,58,0.96),rgba(5,6,12,0.98))] p-4 shadow-[0_18px_50px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.06)]"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-xl">
                <Quote className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <h3 className="line-clamp-1 text-base font-bold text-white">
                  {item.name}
                </h3>
                <p className="mt-1 line-clamp-1 text-sm text-white/45">
                  {item.designation}
                </p>
              </div>
            </div>
            <p className="mt-4 line-clamp-3 text-sm leading-7 text-white/66">
              {item.reviewText}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

const RailButton = ({ direction, onClick, disabled }) => {
  const Icon = direction === "left" ? ChevronLeft : ChevronRight
  const position = direction === "left" ? "left-1" : "right-1"

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? undefined : { scale: 1.06 }}
      whileTap={disabled ? undefined : { scale: 0.96 }}
      className={`absolute ${position} top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/70 text-white shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl transition hover:bg-black/86 disabled:pointer-events-none disabled:opacity-0 sm:flex lg:h-11 lg:w-11`}
    >
      <Icon className="h-5 w-5" />
    </motion.button>
  )
}

const ArrowButton = ({ onClick, direction = "right", disabled = false }) => {
  const Icon = direction === "left" ? ChevronLeft : ChevronRight

  return (
    <motion.button
      whileHover={disabled ? undefined : { y: -2, scale: 1.04 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      onClick={onClick}
      disabled={disabled}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/38 text-white shadow-[0_16px_40px_rgba(0,0,0,0.34)] backdrop-blur-2xl transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35 sm:h-11 sm:w-11"
    >
      <Icon className="h-4 w-4" />
    </motion.button>
  )
}

const EmptyHero = ({ label }) => {
  return (
    <div className="flex min-h-[285px] items-center justify-center text-center text-white/45 sm:min-h-[370px] lg:min-h-[470px]">
      {label}
    </div>
  )
}

const ShelfEmpty = ({ label }) => {
  return (
    <div className="rounded-[14px] border border-dashed border-white/10 bg-white/5 px-4 py-8 text-center text-white/45 shadow-[0_18px_50px_rgba(0,0,0,0.26)] backdrop-blur-2xl">
      {label}
    </div>
  )
}

export default Home