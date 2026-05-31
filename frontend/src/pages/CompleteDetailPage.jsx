


// import React, { useEffect, useMemo, useState } from "react"
// import { useParams, useNavigate } from "react-router-dom"
// import { motion, AnimatePresence } from "framer-motion"
// import {
//   MapPin,
//   CalendarDays,
//   Clock3,
//   Users,
//   UserRound,
//   X,
//   BadgeIndianRupee,
//   ArrowUpRight,
//   Layers3,
//   Sparkles,
//   Crown,
//   Gem,
//   ShieldCheck,
//   TicketCheck,
// } from "lucide-react"
// import api from "../api/api"

// const easeOutExpo = [0.16, 1, 0.3, 1]

// const pageReveal = {
//   hidden: { opacity: 0, y: 24, scale: 0.985, filter: "blur(10px)" },
//   visible: {
//     opacity: 1,
//     y: 0,
//     scale: 1,
//     filter: "blur(0px)",
//     transition: { duration: 0.66, ease: easeOutExpo },
//   },
// }

// const softReveal = {
//   hidden: { opacity: 0, y: 16, filter: "blur(8px)" },
//   visible: {
//     opacity: 1,
//     y: 0,
//     filter: "blur(0px)",
//     transition: { duration: 0.52, ease: easeOutExpo },
//   },
// }

// const staggerWrap = {
//   hidden: {},
//   visible: {
//     transition: {
//       staggerChildren: 0.055,
//       delayChildren: 0.035,
//     },
//   },
// }

// const CompleteDetailPage = () => {
//   const { id } = useParams()
//   const navigate = useNavigate()

//   const [detail, setDetail] = useState(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState("")
//   const [activeOpportunity, setActiveOpportunity] = useState(null)

//   useEffect(() => {
//     const fetchDetail = async () => {
//       try {
//         setLoading(true)
//         setError("")
//         const res = await api.get(`/public/complete-detail/${id}`)
//         if (res.data.success) {
//           setDetail(res.data.data)
//         } else {
//           setError("Failed to fetch detail")
//         }
//       } catch (err) {
//         setError(err.response?.data?.message || "Failed to fetch detail")
//       } finally {
//         setLoading(false)
//       }
//     }

//     if (id) fetchDetail()
//   }, [id])

//   useEffect(() => {
//     const original = document.body.style.overflow
//     if (activeOpportunity) document.body.style.overflow = "hidden"
//     return () => {
//       document.body.style.overflow = original
//     }
//   }, [activeOpportunity])

//   const formattedDate = useMemo(() => formatDate(detail?.date), [detail?.date])
//   const formattedTime = useMemo(() => formatTime(detail?.time), [detail?.time])

//   const ageFrom =
//     detail?.ageRange?.from ?? detail?.ageFrom ?? detail?.age?.from ?? "N/A"
//   const ageTo =
//     detail?.ageRange?.to ?? detail?.ageTo ?? detail?.age?.to ?? "N/A"

//   if (loading) {
//     return (
//       <Shell>
//         <StateCard
//           title="Loading detail..."
//           description="Fetching complete activity information."
//           icon={Sparkles}
//         />
//       </Shell>
//     )
//   }

//   if (error || !detail) {
//     return (
//       <Shell>
//         <StateCard
//           title="Complete Detail Page"
//           description={error || "Detail not found"}
//           icon={ShieldCheck}
//           danger
//         />
//       </Shell>
//     )
//   }

//   return (
//     <div className="detail-ott-scroll min-h-screen overflow-x-hidden bg-[#030305] text-white selection:bg-[#1234ff]/30 selection:text-white">
//       <PageBackground />

//       <AnimatePresence>
//         {activeOpportunity && (
//           <OpportunityModal
//             item={activeOpportunity}
//             onClose={() => setActiveOpportunity(null)}
//             onInquiry={() => navigate("/inquiry")}
//           />
//         )}
//       </AnimatePresence>

//       <div className="relative z-10 mx-auto w-full max-w-[1780px] px-3 pb-10 pt-4 sm:px-5 lg:px-7 xl:px-10">
//         <motion.section
//           variants={pageReveal}
//           initial="hidden"
//           animate="visible"
//           className="relative overflow-hidden rounded-[18px] border border-white/8 bg-white/[0.042] p-3 shadow-[0_28px_100px_rgba(0,0,0,0.52),inset_0_1px_0_rgba(255,255,255,0.065)] backdrop-blur-2xl sm:rounded-[24px] lg:p-4"
//         >
//           <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-24%,rgba(70,98,255,0.30),transparent_42%),linear-gradient(145deg,rgba(255,255,255,0.045),transparent_46%)]" />
//           <motion.div
//             aria-hidden="true"
//             animate={{ x: ["-140%", "140%"] }}
//             transition={{
//               duration: 5.8,
//               repeat: Infinity,
//               ease: "easeInOut",
//               repeatDelay: 3.2,
//             }}
//             className="pointer-events-none absolute inset-y-0 left-0 w-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/9 to-transparent blur-xl"
//           />

//           <div className="relative mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//             <div className="min-w-0">
//               <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#dbe6ff] backdrop-blur-2xl sm:text-[11px]">
//                 <Crown className="h-3.5 w-3.5 text-[#92a7ff]" />
//                 Sponsorship Deck
//               </div>
//               <p className="mt-2 max-w-2xl text-xs leading-5 text-white/46 sm:text-sm">
//                 Event visibility, audience profile, categories, and sponsorship opportunities.
//               </p>
//             </div>

//             <PrimaryButton onClick={() => navigate("/inquiry")}>
//               Inquiry Now
//               <ArrowUpRight className="h-4 w-4" />
//             </PrimaryButton>
//           </div>

//           <motion.div
//             variants={staggerWrap}
//             initial="hidden"
//             animate="visible"
//             className="grid gap-3 lg:grid-cols-[1.5fr_0.9fr] lg:gap-4"
//           >
//             <HeroImageCard
//               image={detail.secondaryImage || detail.primaryImage}
//               alt={detail.name}
//               primary
//             />

//             <HeroImageCard
//               image={detail.primaryImage}
//               alt={`${detail.name} primary`}
//             />
//           </motion.div>
//         </motion.section>

//         <motion.section
//           variants={pageReveal}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.24 }}
//           className="mt-6 overflow-hidden rounded-[18px] border border-white/8 bg-white/[0.042] p-4 shadow-[0_24px_82px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.065)] backdrop-blur-2xl sm:mt-8 sm:rounded-[24px] sm:p-5 lg:p-6"
//         >
//           <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_0%,rgba(70,98,255,0.16),transparent_32%)]" />

//           <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
//             <div className="min-w-0">
//               <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.18em] text-white/58 backdrop-blur-2xl">
//                 <Sparkles className="h-3.5 w-3.5 text-[#92a7ff]" />
//                 Complete Experience
//               </div>

//               <h1 className="mt-3 max-w-5xl text-3xl font-black leading-[1.02] tracking-[-0.06em] text-white sm:text-5xl lg:text-6xl xl:text-7xl">
//                 {detail.name}
//               </h1>
//             </div>

//             <div className="grid gap-2 sm:grid-cols-3 lg:min-w-[620px]">
//               <DetailMeta icon={MapPin} text={detail.destination || "N/A"} />
//               <DetailMeta icon={CalendarDays} text={formattedDate} />
//               <DetailMeta icon={Clock3} text={formattedTime} />
//             </div>
//           </div>
//         </motion.section>

//         <motion.section
//           variants={pageReveal}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.2 }}
//           className="mt-4 grid gap-4 lg:grid-cols-[1.18fr_0.82fr]"
//         >
//           <InfoHeroCard
//             image={detail.secondaryImage || detail.primaryImage}
//             bigValue={detail.footfall || "N/A"}
//             bottomLabel="Expected Footfall"
//             icon={<Users className="h-5 w-5 text-[#92a7ff]" />}
//           />

//           <motion.div
//             variants={softReveal}
//             whileHover={{ y: -5, scale: 1.01 }}
//             transition={{ type: "spring", stiffness: 170, damping: 20 }}
//             className="relative overflow-hidden rounded-[18px] border border-white/8 bg-white/[0.042] p-4 shadow-[0_24px_82px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.065)] backdrop-blur-2xl sm:rounded-[24px] sm:p-5"
//           >
//             <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(70,98,255,0.22),transparent_42%)]" />

//             <div className="relative flex items-center gap-3">
//               <div className="flex h-11 w-11 items-center justify-center rounded-[14px] border border-white/10 bg-white/[0.055] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
//                 <UserRound className="h-5 w-5 text-[#92a7ff]" />
//               </div>
//               <div>
//                 <h3 className="text-2xl font-black tracking-[-0.045em] text-white sm:text-3xl">
//                   Age Range
//                 </h3>
//                 <p className="mt-0.5 text-sm text-white/48">Audience age window</p>
//               </div>
//             </div>

//             <div className="relative mt-5 grid grid-cols-2 gap-3">
//               <AgeValueCard label="From" value={ageFrom} />
//               <AgeValueCard label="To" value={ageTo} />
//             </div>
//           </motion.div>
//         </motion.section>

//         <CompactStorySection
//           eyebrow="More About"
//           title="Experience overview"
//           icon={Gem}
//         >
//           <div className="rounded-[18px] border border-white/8 bg-white/[0.042] p-4 shadow-[0_22px_74px_rgba(0,0,0,0.36),inset_0_1px_0_rgba(255,255,255,0.065)] backdrop-blur-2xl sm:rounded-[24px] sm:p-5 lg:p-6">
//             <p className="text-sm leading-7 text-white/68 sm:text-base lg:text-lg lg:leading-8">
//               {detail.description || "No description available."}
//             </p>
//           </div>
//         </CompactStorySection>

//         <CompactStorySection
//           eyebrow="Audience"
//           title="Audience characteristics"
//           icon={Users}
//         >
//           <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
//             <div className="rounded-[18px] border border-white/8 bg-white/[0.042] p-4 shadow-[0_22px_74px_rgba(0,0,0,0.36),inset_0_1px_0_rgba(255,255,255,0.065)] backdrop-blur-2xl sm:rounded-[24px] sm:p-5">
//               <div className="flex flex-wrap gap-2.5">
//                 {(detail.audiences || []).length ? (
//                   detail.audiences.map((item, index) => (
//                     <motion.span
//                       key={`${item}-${index}`}
//                       whileHover={{ y: -3, scale: 1.02 }}
//                       className="rounded-full border border-white/8 bg-white/[0.055] px-4 py-2 text-sm font-bold text-white/76 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl"
//                     >
//                       {item}
//                     </motion.span>
//                   ))
//                 ) : (
//                   <span className="text-white/45">
//                     No audience characteristics available.
//                   </span>
//                 )}
//               </div>
//             </div>

//             <motion.div
//               whileHover={{ y: -5, scale: 1.01 }}
//               className="overflow-hidden rounded-[18px] border border-white/8 bg-white/[0.042] p-2 shadow-[0_22px_74px_rgba(0,0,0,0.36),inset_0_1px_0_rgba(255,255,255,0.065)] backdrop-blur-2xl sm:rounded-[24px]"
//             >
//               <div className="relative overflow-hidden rounded-[14px] sm:rounded-[20px]">
//                 <img
//                   src={detail.secondaryImage || detail.primaryImage}
//                   alt={detail.destination}
//                   className="h-[170px] w-full object-cover sm:h-[220px]"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/10 to-transparent" />
//               </div>
//               <PrimaryButton onClick={() => navigate("/inquiry")} full className="mt-3">
//                 Get Direction
//                 <ArrowUpRight className="h-4 w-4" />
//               </PrimaryButton>
//             </motion.div>
//           </div>
//         </CompactStorySection>

//         <motion.section
//           variants={pageReveal}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.16 }}
//           className="mt-7 rounded-[18px] border border-white/8 bg-white/[0.042] p-4 shadow-[0_24px_82px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.065)] backdrop-blur-2xl sm:mt-9 sm:rounded-[24px] sm:p-5 lg:p-6"
//         >
//           <SectionHeader
//             eyebrow="Categories"
//             title="Sponsorship Categories"
//             icon={Layers3}
//           />

//           {(detail.sponsorshipCategories || []).length ? (
//             <motion.div
//               variants={staggerWrap}
//               initial="hidden"
//               whileInView="visible"
//               viewport={{ once: true, amount: 0.2 }}
//               className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
//             >
//               {detail.sponsorshipCategories.map((category, index) => (
//                 <CategoryCard key={category._id} category={category} index={index} />
//               ))}
//             </motion.div>
//           ) : (
//             <p className="mt-4 text-white/45">No sponsorship categories available.</p>
//           )}
//         </motion.section>

//         <motion.section
//           variants={pageReveal}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.14 }}
//           className="mt-7 sm:mt-9"
//         >
//           <SectionHeader
//             eyebrow="Opportunities"
//             title="Sponsorship Opportunities"
//             icon={TicketCheck}
//           />

//           {(detail.sponsorshipOpportunities || []).length ? (
//             <motion.div
//               variants={staggerWrap}
//               initial="hidden"
//               whileInView="visible"
//               viewport={{ once: true, amount: 0.16 }}
//               className="mt-4 grid gap-4 xl:grid-cols-2"
//             >
//               {detail.sponsorshipOpportunities.map((item, index) => (
//                 <OpportunityCard
//                   key={index}
//                   item={item}
//                   index={index}
//                   onView={() => setActiveOpportunity(item)}
//                 />
//               ))}
//             </motion.div>
//           ) : (
//             <p className="mt-4 text-white/45">No sponsorship opportunities available.</p>
//           )}
//         </motion.section>

//         <motion.div
//           variants={softReveal}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.35 }}
//           className="mt-8 flex justify-center sm:mt-10"
//         >
//           <PrimaryButton onClick={() => navigate("/inquiry")} size="lg">
//             Inquiry
//             <ArrowUpRight className="h-5 w-5" />
//           </PrimaryButton>
//         </motion.div>
//       </div>

//       <style>{`
//         html { scroll-behavior: smooth; }

//         .detail-ott-scroll {
//           -webkit-font-smoothing: antialiased;
//           text-rendering: geometricPrecision;
//         }

//         .detail-ott-scroll * { -webkit-tap-highlight-color: transparent; }

//         .detail-ott-scrollbar::-webkit-scrollbar {
//           height: 7px;
//           width: 7px;
//         }

//         .detail-ott-scrollbar::-webkit-scrollbar-track {
//           background: rgba(255,255,255,0.04);
//           border-radius: 999px;
//         }

//         .detail-ott-scrollbar::-webkit-scrollbar-thumb {
//           background: linear-gradient(180deg, rgba(55,86,220,0.85), rgba(255,255,255,0.24));
//           border-radius: 999px;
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
//       `}</style>
//     </div>
//   )
// }

// const Shell = ({ children }) => {
//   return (
//     <div className="detail-ott-scroll min-h-screen overflow-x-hidden bg-[#030305] text-white selection:bg-[#1234ff]/30 selection:text-white">
//       <PageBackground />
//       <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1500px] items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
//         {children}
//       </div>
//     </div>
//   )
// }

// const StateCard = ({ title, description, icon: Icon, danger = false }) => {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 24, scale: 0.98, filter: "blur(10px)" }}
//       animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
//       transition={{ duration: 0.62, ease: easeOutExpo }}
//       className="w-full max-w-2xl rounded-[22px] border border-white/8 bg-white/[0.045] p-8 text-center shadow-[0_28px_90px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl"
//     >
//       <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/[0.055] text-[#92a7ff]">
//         <Icon className="h-6 w-6" />
//       </div>
//       <h1 className="mt-5 text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl">
//         {title}
//       </h1>
//       <p
//         className={`mt-3 text-sm leading-7 sm:text-base ${
//           danger ? "text-rose-300" : "text-white/55"
//         }`}
//       >
//         {description}
//       </p>
//     </motion.div>
//   )
// }

// const HeroImageCard = ({ image, alt, primary = false }) => {
//   return (
//     <motion.div
//       variants={softReveal}
//       whileHover={{ y: -5, scale: 1.01 }}
//       transition={{ type: "spring", stiffness: 170, damping: 20 }}
//       className="group relative overflow-hidden rounded-[14px] bg-[#101010] shadow-[0_22px_70px_rgba(0,0,0,0.45)] sm:rounded-[18px]"
//     >
//       <img
//         src={image}
//         alt={alt}
//         className={`${
//           primary ? "h-[280px] sm:h-[360px] lg:h-[460px]" : "h-[220px] sm:h-[360px] lg:h-[460px]"
//         } w-full object-cover transition duration-700 group-hover:scale-[1.04]`}
//       />
//       <div className="absolute inset-0 bg-gradient-to-t from-black/62 via-black/6 to-transparent" />
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(80,105,255,0.20),transparent_36%)]" />
//     </motion.div>
//   )
// }

// const CompactStorySection = ({ eyebrow, title, icon: Icon, children }) => {
//   return (
//     <motion.section
//       variants={pageReveal}
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true, amount: 0.17 }}
//       className="mt-7 sm:mt-9"
//     >
//       <div className="mb-3">
//         <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-white/58 backdrop-blur-2xl sm:text-[11px]">
//           <Icon className="h-3.5 w-3.5 text-[#92a7ff]" />
//           {eyebrow}
//         </div>
//         <h2 className="mt-2 text-2xl font-black tracking-[-0.045em] text-white sm:text-4xl">
//           {title}
//         </h2>
//       </div>
//       {children}
//     </motion.section>
//   )
// }

// const SectionHeader = ({ eyebrow, title, icon: Icon }) => {
//   return (
//     <div>
//       <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-white/58 backdrop-blur-2xl sm:text-[11px]">
//         <Icon className="h-3.5 w-3.5 text-[#92a7ff]" />
//         {eyebrow}
//       </div>
//       <h2 className="mt-2 text-2xl font-black tracking-[-0.045em] text-white sm:text-4xl lg:text-5xl">
//         {title}
//       </h2>
//     </div>
//   )
// }

// const OpportunityModal = ({ item, onClose, onInquiry }) => {
//   const deliverables = item?.deliverables || []

//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       className="fixed inset-0 z-[140] flex items-center justify-center bg-black/80 p-3 backdrop-blur-xl sm:p-4"
//     >
//       <motion.div
//         initial={{ opacity: 0, scale: 0.94, y: 24, filter: "blur(12px)" }}
//         animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
//         exit={{ opacity: 0, scale: 0.97, y: 12, filter: "blur(8px)" }}
//         transition={{ duration: 0.48, ease: easeOutExpo }}
//         className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[20px] border border-white/8 bg-[#070913] shadow-[0_34px_120px_rgba(0,0,0,0.70),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:rounded-[26px]"
//       >
//         <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-12%,rgba(70,98,255,0.30),transparent_42%),linear-gradient(145deg,rgba(255,255,255,0.04),transparent_48%)]" />

//         <button
//           onClick={onClose}
//           className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.055] text-white shadow-[0_16px_42px_rgba(0,0,0,0.32)] backdrop-blur-2xl transition hover:bg-white/[0.09]"
//         >
//           <X className="h-5 w-5" />
//         </button>

//         <div className="detail-ott-scrollbar relative overflow-y-auto px-4 py-5 sm:px-7 sm:py-7">
//           <div className="pr-12 lg:pr-14">
//             <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.18em] text-white/58 backdrop-blur-2xl">
//               <BadgeIndianRupee className="h-3.5 w-3.5 text-[#92a7ff]" />
//               Opportunity Details
//             </div>
//             <h3 className="mt-4 text-3xl font-black uppercase tracking-[-0.05em] text-white sm:text-4xl lg:text-5xl">
//               {item.heading || "Untitled"}
//             </h3>
//             <p className="mt-3 max-w-4xl text-sm leading-7 text-white/66 sm:text-base sm:leading-8">
//               {item.secondaryDescription || item.primaryDescription || "No details available."}
//             </p>
//           </div>

//           <div className="mt-6 border-t border-white/8 pt-5">
//             <h4 className="text-2xl font-black tracking-[-0.035em] text-white sm:text-3xl">
//               Deliverables
//             </h4>

//             {deliverables.length ? (
//               <div className="mt-4 overflow-hidden rounded-[18px] border border-white/8 bg-white/[0.035] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl">
//                 <div className="hidden grid-cols-[1.3fr_120px] gap-4 border-b border-white/8 px-5 py-3 text-sm font-bold text-white/52 md:grid">
//                   <div>Description</div>
//                   <div>Qty</div>
//                 </div>

//                 <div className="detail-ott-scrollbar max-h-[360px] overflow-y-auto p-4">
//                   <div className="space-y-3">
//                     {deliverables.map((row, index) => (
//                       <div
//                         key={index}
//                         className="grid gap-3 md:grid-cols-[1.3fr_120px] md:gap-4"
//                       >
//                         <div className="rounded-[14px] border border-white/8 bg-white/[0.055] px-4 py-3 text-sm font-semibold text-white/80 backdrop-blur-xl sm:text-base">
//                           {row.name || row.text || row.description || "Deliverable"}
//                         </div>
//                         <div className="rounded-[14px] border border-white/8 bg-white/[0.055] px-4 py-3 text-center text-sm font-semibold text-white/80 backdrop-blur-xl sm:text-base">
//                           <span className="mr-2 text-[10px] uppercase tracking-[0.14em] text-white/35 md:hidden">
//                             Qty
//                           </span>
//                           {row.quantity || 0}
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             ) : (
//               <p className="mt-4 text-white/45">No deliverables available.</p>
//             )}
//           </div>

//           <div className="mt-6 flex flex-col gap-4 border-t border-white/8 pt-5 sm:flex-row sm:items-end sm:justify-between">
//             <div>
//               <div className="text-4xl font-black tracking-[-0.05em] text-white sm:text-5xl">
//                 ₹ {item.totalAmount || 0}
//               </div>
//               <div className="mt-1 text-sm text-white/48 sm:text-base">
//                 Total Payable
//               </div>
//             </div>

//             <PrimaryButton onClick={onInquiry} size="lg">
//               Inquiry
//               <ArrowUpRight className="h-5 w-5" />
//             </PrimaryButton>
//           </div>
//         </div>
//       </motion.div>
//     </motion.div>
//   )
// }

// const DetailMeta = ({ icon: Icon, text }) => {
//   return (
//     <motion.div
//       variants={softReveal}
//       whileHover={{ y: -3, scale: 1.01 }}
//       className="flex min-w-0 items-center gap-3 rounded-full border border-white/8 bg-white/[0.055] px-4 py-3 text-sm font-bold text-white/78 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl"
//     >
//       <Icon className="h-4 w-4 shrink-0 text-[#92a7ff]" />
//       <span className="min-w-0 truncate">{text}</span>
//     </motion.div>
//   )
// }

// const InfoHeroCard = ({ image, bigValue, bottomLabel, icon }) => {
//   return (
//     <motion.div
//       variants={softReveal}
//       whileHover={{ y: -5, scale: 1.01 }}
//       transition={{ type: "spring", stiffness: 170, damping: 20 }}
//       className="relative overflow-hidden rounded-[18px] border border-white/8 bg-white/[0.042] shadow-[0_24px_82px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.065)] backdrop-blur-2xl sm:rounded-[24px]"
//     >
//       <img
//         src={image}
//         alt={bottomLabel}
//         className="h-[210px] w-full object-cover sm:h-[250px] lg:h-[280px]"
//       />
//       <div className="absolute inset-0 bg-gradient-to-t from-black/84 via-black/34 to-black/12" />
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(80,105,255,0.22),transparent_36%)]" />
//       <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
//         <div className="text-5xl font-black leading-none tracking-[-0.06em] text-white sm:text-7xl lg:text-8xl">
//           {bigValue}
//         </div>
//         <div className="mt-4 flex items-center gap-3 rounded-full border border-white/10 bg-black/46 px-4 py-2 shadow-[0_16px_44px_rgba(0,0,0,0.28)] backdrop-blur-2xl">
//           {icon}
//           <span className="text-sm font-bold text-white/84 sm:text-base lg:text-lg">
//             {bottomLabel}
//           </span>
//         </div>
//       </div>
//     </motion.div>
//   )
// }

// const AgeValueCard = ({ label, value }) => {
//   return (
//     <motion.div
//       variants={softReveal}
//       whileHover={{ y: -4, scale: 1.02 }}
//       className="rounded-[18px] border border-white/8 bg-white/[0.055] px-4 py-6 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl"
//     >
//       <div className="text-5xl font-black leading-none tracking-[-0.06em] text-white sm:text-6xl">
//         {value}
//       </div>
//       <div className="mt-2 text-sm text-white/52 sm:text-base">{label}</div>
//     </motion.div>
//   )
// }

// const CategoryCard = ({ category, index }) => {
//   const accents = [
//     "from-[#1d2b7a] via-[#091135] to-[#050713]",
//     "from-[#132154] via-[#091135] to-[#050713]",
//     "from-[#211a5a] via-[#091135] to-[#050713]",
//     "from-[#102241] via-[#091135] to-[#050713]",
//   ]
//   const accent = accents[index % accents.length]

//   return (
//     <motion.div
//       variants={softReveal}
//       whileHover={{ y: -7, scale: 1.02 }}
//       transition={{ type: "spring", stiffness: 190, damping: 20 }}
//       className={`group relative overflow-hidden rounded-[18px] border border-white/8 bg-gradient-to-br ${accent} p-4 shadow-[0_22px_74px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.065)] backdrop-blur-2xl sm:p-5`}
//     >
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(100,123,255,0.22),transparent_36%)] opacity-80" />
//       <div className="relative flex h-11 w-11 items-center justify-center rounded-[14px] border border-white/10 bg-white/[0.055] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
//         <Sparkles className="h-5 w-5 text-[#92a7ff]" />
//       </div>
//       <h3 className="relative mt-4 text-xl font-black tracking-[-0.045em] text-white sm:text-2xl">
//         {category.name}
//       </h3>
//       <p className="relative mt-2 text-sm leading-6 text-white/58">
//         Category visibility aligned to this activity’s audience flow.
//       </p>
//     </motion.div>
//   )
// }

// const OpportunityCard = ({ item, index, onView }) => {
//   return (
//     <motion.div
//       variants={softReveal}
//       whileHover={{ y: -7, scale: 1.015 }}
//       transition={{ type: "spring", stiffness: 185, damping: 20 }}
//       className="group relative overflow-hidden rounded-[18px] border border-white/8 bg-white/[0.042] p-4 shadow-[0_24px_82px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.065)] backdrop-blur-2xl sm:rounded-[24px] sm:p-5"
//     >
//       <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(70,98,255,0.24),transparent_40%),linear-gradient(145deg,rgba(255,255,255,0.035),transparent_48%)]" />

//       <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
//         <div className="min-w-0">
//           <h3 className="text-2xl font-black uppercase tracking-[-0.045em] text-white sm:text-3xl">
//             {item.heading || "Untitled"}
//           </h3>
//           <p className="mt-3 max-w-[760px] text-sm leading-7 text-white/64 sm:text-base">
//             {item.primaryDescription || "No primary description available."}
//           </p>
//         </div>

//         <div className="w-fit shrink-0 rounded-full border border-white/8 bg-white/[0.055] px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white/66 backdrop-blur-2xl">
//           Negotiable
//         </div>
//       </div>

//       <div className="relative mt-5">
//         <InfoTile value={item.sponsorMode || "Cash"} label="Sponsor Mode" />
//       </div>

//       <PrimaryButton onClick={onView} full className="relative mt-5">
//         View Details
//         <ArrowUpRight className="h-4 w-4" />
//       </PrimaryButton>
//     </motion.div>
//   )
// }

// const InfoTile = ({ value, label }) => {
//   return (
//     <div className="rounded-[16px] border border-white/8 bg-white/[0.055] px-4 py-4 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl">
//       <div className="text-lg font-black text-white sm:text-xl">{value}</div>
//       <div className="mt-1 text-xs text-white/45 sm:text-sm">{label}</div>
//     </div>
//   )
// }

// const PrimaryButton = ({
//   children,
//   onClick,
//   full = false,
//   size = "md",
//   className = "",
// }) => {
//   return (
//     <motion.button
//       whileHover={{ y: -2, scale: 1.02 }}
//       whileTap={{ scale: 0.97 }}
//       onClick={onClick}
//       className={`inline-flex items-center justify-center gap-2 rounded-full bg-white font-black text-black shadow-[0_16px_42px_rgba(255,255,255,0.12)] transition hover:bg-white/90 ${
//         full ? "w-full" : ""
//       } ${
//         size === "lg" ? "px-8 py-4 text-base" : "px-5 py-3 text-sm sm:px-6"
//       } ${className}`}
//     >
//       {children}
//     </motion.button>
//   )
// }

// const PageBackground = () => {
//   return (
//     <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
//       <div className="absolute inset-0 bg-[#030305]" />
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(30,48,142,0.38),transparent_36%),radial-gradient(circle_at_90%_20%,rgba(20,33,92,0.28),transparent_32%),radial-gradient(circle_at_0%_55%,rgba(24,36,96,0.26),transparent_35%)]" />
//       <motion.div
//         animate={{ x: ["-18%", "18%", "-18%"], opacity: [0.05, 0.14, 0.05] }}
//         transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
//         className="absolute inset-y-0 left-0 w-[58%] skew-x-[-12deg] bg-gradient-to-r from-transparent via-[#3454ff]/20 to-transparent blur-2xl"
//       />
//       <div className="absolute inset-0 opacity-[0.08] bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.18)_1px,transparent_0)] [background-size:28px_28px]" />
//       <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#071250]/35 to-transparent" />
//     </div>
//   )
// }

// const formatDate = (dateValue) => {
//   if (!dateValue) return "N/A"
//   const date = new Date(dateValue)
//   if (Number.isNaN(date.getTime())) return dateValue

//   const day = String(date.getDate()).padStart(2, "0")
//   const month = String(date.getMonth() + 1).padStart(2, "0")
//   const year = date.getFullYear()
//   return `${day}/${month}/${year}`
// }

// const formatTime = (timeValue) => {
//   if (!timeValue) return "N/A"
//   return timeValue
// }

// export default CompleteDetailPage




















// import React, { useEffect, useMemo, useState } from "react"
// import { useParams, useNavigate } from "react-router-dom"
// import { motion, AnimatePresence } from "framer-motion"
// import {
//   MapPin,
//   CalendarDays,
//   Clock3,
//   Users,
//   UserRound,
//   X,
//   BadgeIndianRupee,
//   ArrowUpRight,
//   Layers3,
//   Sparkles,
//   Crown,
//   Gem,
//   ShieldCheck,
//   TicketCheck,
// } from "lucide-react"
// import api from "../api/api"

// const easeOutExpo = [0.16, 1, 0.3, 1]

// const pageReveal = {
//   hidden: { opacity: 0, y: 14, scale: 0.992 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     scale: 1,
//     transition: { duration: 0.34, ease: easeOutExpo },
//   },
// }

// const softReveal = {
//   hidden: { opacity: 0, y: 10 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.28, ease: easeOutExpo },
//   },
// }

// const staggerWrap = {
//   hidden: {},
//   visible: {
//     transition: {
//       staggerChildren: 0.03,
//       delayChildren: 0.01,
//     },
//   },
// }

// const CompleteDetailPage = () => {
//   const { id } = useParams()
//   const navigate = useNavigate()

//   const [detail, setDetail] = useState(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState("")
//   const [activeOpportunity, setActiveOpportunity] = useState(null)

//   useEffect(() => {
//     const fetchDetail = async () => {
//       try {
//         setLoading(true)
//         setError("")
//         const res = await api.get(`/public/complete-detail/${id}`)
//         if (res.data.success) {
//           setDetail(res.data.data)
//         } else {
//           setError("Failed to fetch detail")
//         }
//       } catch (err) {
//         setError(err.response?.data?.message || "Failed to fetch detail")
//       } finally {
//         setLoading(false)
//       }
//     }

//     if (id) fetchDetail()
//   }, [id])

//   useEffect(() => {
//     const original = document.body.style.overflow
//     if (activeOpportunity) document.body.style.overflow = "hidden"
//     return () => {
//       document.body.style.overflow = original
//     }
//   }, [activeOpportunity])

//   const formattedDate = useMemo(() => formatDate(detail?.date), [detail?.date])
//   const formattedTime = useMemo(() => formatTime(detail?.time), [detail?.time])

//   const ageFrom =
//     detail?.ageRange?.from ?? detail?.ageFrom ?? detail?.age?.from ?? "N/A"
//   const ageTo =
//     detail?.ageRange?.to ?? detail?.ageTo ?? detail?.age?.to ?? "N/A"

//   if (loading) {
//     return (
//       <Shell>
//         <StateCard
//           title="Loading detail..."
//           description="Fetching complete activity information."
//           icon={Sparkles}
//         />
//       </Shell>
//     )
//   }

//   if (error || !detail) {
//     return (
//       <Shell>
//         <StateCard
//           title="Complete Detail Page"
//           description={error || "Detail not found"}
//           icon={ShieldCheck}
//           danger
//         />
//       </Shell>
//     )
//   }

//   return (
//     <div className="detail-ott-scroll min-h-screen overflow-x-hidden bg-[#030305] text-[#dce7ff] selection:bg-[#9fb3ff]/25 selection:text-white">
//       <PageBackground />

//       <AnimatePresence>
//         {activeOpportunity && (
//           <OpportunityModal
//             item={activeOpportunity}
//             onClose={() => setActiveOpportunity(null)}
//             onInquiry={() => navigate("/inquiry")}
//           />
//         )}
//       </AnimatePresence>

//       <div className="relative z-10 mx-auto w-full max-w-[1780px] px-3 pb-10 pt-4 sm:px-5 lg:px-7 xl:px-10">
//         <motion.section
//           variants={pageReveal}
//           initial="hidden"
//           animate="visible"
//           className="relative overflow-hidden rounded-[18px] border border-[#9fb3ff]/14 bg-[#07080d]/88 p-3 shadow-[0_24px_90px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:rounded-[24px] lg:p-4"
//         >
//           <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-24%,rgba(159,179,255,0.18),transparent_42%),linear-gradient(145deg,rgba(255,255,255,0.045),transparent_46%)]" />
//           <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9fb3ff]/48 to-transparent" />

//           <div className="relative mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//             <div className="min-w-0">
//               <div className="inline-flex items-center gap-2 rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#cbd8ff] backdrop-blur-2xl sm:text-[11px]">
//                 <Crown className="h-3.5 w-3.5 text-[#9fb3ff]" />
//                 Sponsorship Deck
//               </div>
//               <p className="mt-2 max-w-2xl text-xs leading-5 text-[#cbd8ff]/56 sm:text-sm">
//                 Event visibility, audience profile, categories, and sponsorship opportunities.
//               </p>
//             </div>

//             <PrimaryButton onClick={() => navigate("/inquiry")}>
//               Inquiry Now
//               <ArrowUpRight className="h-4 w-4" />
//             </PrimaryButton>
//           </div>

//           <motion.div
//             variants={staggerWrap}
//             initial="hidden"
//             animate="visible"
//             className="grid gap-3 lg:grid-cols-[1.5fr_0.9fr] lg:gap-4"
//           >
//             <HeroImageCard
//               image={detail.secondaryImage || detail.primaryImage}
//               alt={detail.name}
//               primary
//             />

//             <HeroImageCard
//               image={detail.primaryImage}
//               alt={`${detail.name} primary`}
//             />
//           </motion.div>
//         </motion.section>

//         <motion.section
//           variants={pageReveal}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.08 }}
//           className="relative mt-6 overflow-hidden rounded-[18px] border border-[#9fb3ff]/14 bg-[#07080d]/86 p-4 shadow-[0_22px_82px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:mt-8 sm:rounded-[24px] sm:p-5 lg:p-6"
//         >
//           <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_0%,rgba(159,179,255,0.14),transparent_34%)]" />

//           <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
//             <div className="min-w-0">
//               <div className="inline-flex items-center gap-2 rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.18em] text-[#cbd8ff]/72 backdrop-blur-2xl">
//                 <Sparkles className="h-3.5 w-3.5 text-[#9fb3ff]" />
//                 Complete Experience
//               </div>

//               <h1 className="mt-3 max-w-5xl text-3xl font-black leading-[1.02] tracking-[-0.06em] text-[#eef3ff]/90 sm:text-5xl lg:text-6xl xl:text-7xl">
//                 {detail.name}
//               </h1>
//             </div>

//             <div className="grid gap-2 sm:grid-cols-3 lg:min-w-[620px]">
//               <DetailMeta icon={MapPin} text={detail.destination || "N/A"} />
//               <DetailMeta icon={CalendarDays} text={formattedDate} />
//               <DetailMeta icon={Clock3} text={formattedTime} />
//             </div>
//           </div>
//         </motion.section>

//         <motion.section
//           variants={pageReveal}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.08 }}
//           className="mt-4 grid gap-4 lg:grid-cols-[1.18fr_0.82fr]"
//         >
//           <InfoHeroCard
//             image={detail.secondaryImage || detail.primaryImage}
//             bigValue={detail.footfall || "N/A"}
//             bottomLabel="Expected Footfall"
//             icon={<Users className="h-5 w-5 text-[#9fb3ff]" />}
//           />

//           <motion.div
//             variants={softReveal}
//             whileHover={{ y: -4, scale: 1.008 }}
//             transition={{ type: "spring", stiffness: 190, damping: 22 }}
//             className="relative overflow-hidden rounded-[18px] border border-[#9fb3ff]/14 bg-[#07080d]/86 p-4 shadow-[0_22px_82px_rgba(0,0,0,0.66),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:rounded-[24px] sm:p-5"
//           >
//             <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(159,179,255,0.16),transparent_42%)]" />

//             <div className="relative flex items-center gap-3">
//               <div className="flex h-11 w-11 items-center justify-center rounded-[14px] border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
//                 <UserRound className="h-5 w-5 text-[#9fb3ff]" />
//               </div>
//               <div>
//                 <h3 className="text-2xl font-black tracking-[-0.045em] text-[#eef3ff]/90 sm:text-3xl">
//                   Age Range
//                 </h3>
//                 <p className="mt-0.5 text-sm text-[#cbd8ff]/52">
//                   Audience age window
//                 </p>
//               </div>
//             </div>

//             <div className="relative mt-5 grid grid-cols-2 gap-3">
//               <AgeValueCard label="From" value={ageFrom} />
//               <AgeValueCard label="To" value={ageTo} />
//             </div>
//           </motion.div>
//         </motion.section>

//         <CompactStorySection
//           eyebrow="More About"
//           title="Experience overview"
//           icon={Gem}
//         >
//           <div className="rounded-[18px] border border-[#9fb3ff]/14 bg-[#07080d]/86 p-4 shadow-[0_20px_72px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:rounded-[24px] sm:p-5 lg:p-6">
//             <p className="text-sm leading-7 text-[#dce7ff]/70 sm:text-base lg:text-lg lg:leading-8">
//               {detail.description || "No description available."}
//             </p>
//           </div>
//         </CompactStorySection>

//         <CompactStorySection
//           eyebrow="Audience"
//           title="Audience characteristics"
//           icon={Users}
//         >
//           <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
//             <div className="rounded-[18px] border border-[#9fb3ff]/14 bg-[#07080d]/86 p-4 shadow-[0_20px_72px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:rounded-[24px] sm:p-5">
//               <div className="flex flex-wrap gap-2.5">
//                 {(detail.audiences || []).length ? (
//                   detail.audiences.map((item, index) => (
//                     <motion.span
//                       key={`${item}-${index}`}
//                       whileHover={{ y: -2, scale: 1.015 }}
//                       transition={{ duration: 0.16 }}
//                       className="rounded-full border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 py-2 text-sm font-bold text-[#e2ebff]/76 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl"
//                     >
//                       {item}
//                     </motion.span>
//                   ))
//                 ) : (
//                   <span className="text-[#cbd8ff]/45">
//                     No audience characteristics available.
//                   </span>
//                 )}
//               </div>
//             </div>

//             <motion.div
//               whileHover={{ y: -4, scale: 1.008 }}
//               transition={{ type: "spring", stiffness: 190, damping: 22 }}
//               className="overflow-hidden rounded-[18px] border border-[#9fb3ff]/14 bg-[#07080d]/86 p-2 shadow-[0_20px_72px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:rounded-[24px]"
//             >
//               <div className="relative overflow-hidden rounded-[14px] sm:rounded-[20px]">
//                 <img
//                   src={detail.secondaryImage || detail.primaryImage}
//                   alt={detail.destination}
//                   className="h-[170px] w-full object-cover sm:h-[220px]"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-[#030305]/82 via-[#030305]/12 to-transparent" />
//               </div>
//               <PrimaryButton onClick={() => navigate("/inquiry")} full className="mt-3">
//                 Get Direction
//                 <ArrowUpRight className="h-4 w-4" />
//               </PrimaryButton>
//             </motion.div>
//           </div>
//         </CompactStorySection>

//         <motion.section
//           variants={pageReveal}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.08 }}
//           className="mt-7 rounded-[18px] border border-[#9fb3ff]/14 bg-[#07080d]/86 p-4 shadow-[0_22px_82px_rgba(0,0,0,0.66),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:mt-9 sm:rounded-[24px] sm:p-5 lg:p-6"
//         >
//           <SectionHeader
//             eyebrow="Categories"
//             title="Sponsorship Categories"
//             icon={Layers3}
//           />

//           {(detail.sponsorshipCategories || []).length ? (
//             <motion.div
//               variants={staggerWrap}
//               initial="hidden"
//               whileInView="visible"
//               viewport={{ once: true, amount: 0.08 }}
//               className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
//             >
//               {detail.sponsorshipCategories.map((category, index) => (
//                 <CategoryCard key={category._id} category={category} index={index} />
//               ))}
//             </motion.div>
//           ) : (
//             <p className="mt-4 text-[#cbd8ff]/45">
//               No sponsorship categories available.
//             </p>
//           )}
//         </motion.section>

//         <motion.section
//           variants={pageReveal}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.08 }}
//           className="mt-7 sm:mt-9"
//         >
//           <SectionHeader
//             eyebrow="Opportunities"
//             title="Sponsorship Opportunities"
//             icon={TicketCheck}
//           />

//           {(detail.sponsorshipOpportunities || []).length ? (
//             <motion.div
//               variants={staggerWrap}
//               initial="hidden"
//               whileInView="visible"
//               viewport={{ once: true, amount: 0.08 }}
//               className="mt-4 grid gap-4 xl:grid-cols-2"
//             >
//               {detail.sponsorshipOpportunities.map((item, index) => (
//                 <OpportunityCard
//                   key={index}
//                   item={item}
//                   index={index}
//                   onView={() => setActiveOpportunity(item)}
//                 />
//               ))}
//             </motion.div>
//           ) : (
//             <p className="mt-4 text-[#cbd8ff]/45">
//               No sponsorship opportunities available.
//             </p>
//           )}
//         </motion.section>

//         <motion.div
//           variants={softReveal}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, amount: 0.12 }}
//           className="mt-8 flex justify-center sm:mt-10"
//         >
//           <PrimaryButton onClick={() => navigate("/inquiry")} size="lg">
//             Inquiry
//             <ArrowUpRight className="h-5 w-5" />
//           </PrimaryButton>
//         </motion.div>
//       </div>

//       <style>{`
//         html { scroll-behavior: smooth; }

//         .detail-ott-scroll {
//           -webkit-font-smoothing: antialiased;
//           text-rendering: geometricPrecision;
//         }

//         .detail-ott-scroll * { -webkit-tap-highlight-color: transparent; }

//         .detail-ott-scrollbar::-webkit-scrollbar {
//           height: 7px;
//           width: 7px;
//         }

//         .detail-ott-scrollbar::-webkit-scrollbar-track {
//           background: rgba(159,179,255,0.08);
//           border-radius: 999px;
//         }

//         .detail-ott-scrollbar::-webkit-scrollbar-thumb {
//           background: linear-gradient(180deg, rgba(159,179,255,0.88), rgba(255,255,255,0.20));
//           border-radius: 999px;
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
//       `}</style>
//     </div>
//   )
// }

// const Shell = ({ children }) => {
//   return (
//     <div className="detail-ott-scroll min-h-screen overflow-x-hidden bg-[#030305] text-[#dce7ff] selection:bg-[#9fb3ff]/25 selection:text-white">
//       <PageBackground />
//       <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1500px] items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
//         {children}
//       </div>
//     </div>
//   )
// }

// const StateCard = ({ title, description, icon: Icon, danger = false }) => {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 14, scale: 0.992 }}
//       animate={{ opacity: 1, y: 0, scale: 1 }}
//       transition={{ duration: 0.34, ease: easeOutExpo }}
//       className="w-full max-w-2xl rounded-[22px] border border-[#9fb3ff]/14 bg-[#07080d]/88 p-8 text-center shadow-[0_24px_90px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl"
//     >
//       <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 text-[#9fb3ff]">
//         <Icon className="h-6 w-6" />
//       </div>
//       <h1 className="mt-5 text-3xl font-black tracking-[-0.04em] text-[#eef3ff]/90 sm:text-4xl">
//         {title}
//       </h1>
//       <p
//         className={`mt-3 text-sm leading-7 sm:text-base ${
//           danger ? "text-rose-300" : "text-[#cbd8ff]/58"
//         }`}
//       >
//         {description}
//       </p>
//     </motion.div>
//   )
// }

// const HeroImageCard = ({ image, alt, primary = false }) => {
//   return (
//     <motion.div
//       variants={softReveal}
//       whileHover={{ y: -4, scale: 1.008 }}
//       transition={{ type: "spring", stiffness: 190, damping: 22 }}
//       className="group relative overflow-hidden rounded-[14px] bg-[#07080d] shadow-[0_22px_70px_rgba(0,0,0,0.72)] sm:rounded-[18px]"
//     >
//       <img
//         src={image}
//         alt={alt}
//         className={`${
//           primary
//             ? "h-[280px] sm:h-[360px] lg:h-[460px]"
//             : "h-[220px] sm:h-[360px] lg:h-[460px]"
//         } w-full object-cover transition duration-500 group-hover:scale-[1.035]`}
//       />
//       <div className="absolute inset-0 bg-gradient-to-t from-[#030305]/70 via-[#030305]/8 to-transparent" />
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(159,179,255,0.18),transparent_36%)]" />
//     </motion.div>
//   )
// }

// const CompactStorySection = ({ eyebrow, title, icon: Icon, children }) => {
//   return (
//     <motion.section
//       variants={pageReveal}
//       initial="hidden"
//       whileInView="visible"
//       viewport={{ once: true, amount: 0.08 }}
//       className="mt-7 sm:mt-9"
//     >
//       <div className="mb-3">
//         <div className="inline-flex items-center gap-2 rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#cbd8ff]/72 backdrop-blur-2xl sm:text-[11px]">
//           <Icon className="h-3.5 w-3.5 text-[#9fb3ff]" />
//           {eyebrow}
//         </div>
//         <h2 className="mt-2 text-2xl font-black tracking-[-0.045em] text-[#eef3ff]/90 sm:text-4xl">
//           {title}
//         </h2>
//       </div>
//       {children}
//     </motion.section>
//   )
// }

// const SectionHeader = ({ eyebrow, title, icon: Icon }) => {
//   return (
//     <div>
//       <div className="inline-flex items-center gap-2 rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#cbd8ff]/72 backdrop-blur-2xl sm:text-[11px]">
//         <Icon className="h-3.5 w-3.5 text-[#9fb3ff]" />
//         {eyebrow}
//       </div>
//       <h2 className="mt-2 text-2xl font-black tracking-[-0.045em] text-[#eef3ff]/90 sm:text-4xl lg:text-5xl">
//         {title}
//       </h2>
//     </div>
//   )
// }

// const OpportunityModal = ({ item, onClose, onInquiry }) => {
//   const deliverables = item?.deliverables || []

//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       transition={{ duration: 0.18 }}
//       className="fixed inset-0 z-[140] flex items-center justify-center bg-black/82 p-3 backdrop-blur-lg sm:p-4"
//     >
//       <motion.div
//         initial={{ opacity: 0, scale: 0.97, y: 12 }}
//         animate={{ opacity: 1, scale: 1, y: 0 }}
//         exit={{ opacity: 0, scale: 0.98, y: 8 }}
//         transition={{ duration: 0.24, ease: easeOutExpo }}
//         className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[20px] border border-[#9fb3ff]/14 bg-[#07080d] shadow-[0_34px_110px_rgba(0,0,0,0.78),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:rounded-[26px]"
//       >
//         <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-12%,rgba(159,179,255,0.18),transparent_42%),linear-gradient(145deg,rgba(255,255,255,0.04),transparent_48%)]" />

//         <button
//           onClick={onClose}
//           className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 text-[#e7eeff] shadow-[0_16px_42px_rgba(0,0,0,0.44)] backdrop-blur-2xl transition hover:bg-[#9fb3ff]/12"
//         >
//           <X className="h-5 w-5" />
//         </button>

//         <div className="detail-ott-scrollbar relative overflow-y-auto px-4 py-5 sm:px-7 sm:py-7">
//           <div className="pr-12 lg:pr-14">
//             <div className="inline-flex items-center gap-2 rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.18em] text-[#cbd8ff]/72 backdrop-blur-2xl">
//               <BadgeIndianRupee className="h-3.5 w-3.5 text-[#9fb3ff]" />
//               Opportunity Details
//             </div>
//             <h3 className="mt-4 text-3xl font-black uppercase tracking-[-0.05em] text-[#eef3ff]/90 sm:text-4xl lg:text-5xl">
//               {item.heading || "Untitled"}
//             </h3>
//             <p className="mt-3 max-w-4xl text-sm leading-7 text-[#dce7ff]/68 sm:text-base sm:leading-8">
//               {item.secondaryDescription || item.primaryDescription || "No details available."}
//             </p>
//           </div>

//           <div className="mt-6 border-t border-[#9fb3ff]/12 pt-5">
//             <h4 className="text-2xl font-black tracking-[-0.035em] text-[#eef3ff]/90 sm:text-3xl">
//               Deliverables
//             </h4>

//             {deliverables.length ? (
//               <div className="mt-4 overflow-hidden rounded-[18px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl">
//                 <div className="hidden grid-cols-[1.3fr_120px] gap-4 border-b border-[#9fb3ff]/12 px-5 py-3 text-sm font-bold text-[#cbd8ff]/56 md:grid">
//                   <div>Description</div>
//                   <div>Qty</div>
//                 </div>

//                 <div className="detail-ott-scrollbar max-h-[360px] overflow-y-auto p-4">
//                   <div className="space-y-3">
//                     {deliverables.map((row, index) => (
//                       <div
//                         key={index}
//                         className="grid gap-3 md:grid-cols-[1.3fr_120px] md:gap-4"
//                       >
//                         <div className="rounded-[14px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 py-3 text-sm font-semibold text-[#e2ebff]/80 backdrop-blur-xl sm:text-base">
//                           {row.name || row.text || row.description || "Deliverable"}
//                         </div>
//                         <div className="rounded-[14px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 py-3 text-center text-sm font-semibold text-[#e2ebff]/80 backdrop-blur-xl sm:text-base">
//                           <span className="mr-2 text-[10px] uppercase tracking-[0.14em] text-[#cbd8ff]/40 md:hidden">
//                             Qty
//                           </span>
//                           {row.quantity || 0}
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             ) : (
//               <p className="mt-4 text-[#cbd8ff]/45">No deliverables available.</p>
//             )}
//           </div>

//           <div className="mt-6 flex flex-col gap-4 border-t border-[#9fb3ff]/12 pt-5 sm:flex-row sm:items-end sm:justify-between">
//             <div>
//               <div className="text-4xl font-black tracking-[-0.05em] text-[#eef3ff]/90 sm:text-5xl">
//                 ₹ {item.totalAmount || 0}
//               </div>
//               <div className="mt-1 text-sm text-[#cbd8ff]/52 sm:text-base">
//                 Total Payable
//               </div>
//             </div>

//             <PrimaryButton onClick={onInquiry} size="lg">
//               Inquiry
//               <ArrowUpRight className="h-5 w-5" />
//             </PrimaryButton>
//           </div>
//         </div>
//       </motion.div>
//     </motion.div>
//   )
// }

// const DetailMeta = ({ icon: Icon, text }) => {
//   return (
//     <motion.div
//       variants={softReveal}
//       whileHover={{ y: -2, scale: 1.006 }}
//       transition={{ duration: 0.16 }}
//       className="flex min-w-0 items-center gap-3 rounded-full border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 py-3 text-sm font-bold text-[#e2ebff]/76 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl"
//     >
//       <Icon className="h-4 w-4 shrink-0 text-[#9fb3ff]" />
//       <span className="min-w-0 truncate">{text}</span>
//     </motion.div>
//   )
// }

// const InfoHeroCard = ({ image, bigValue, bottomLabel, icon }) => {
//   return (
//     <motion.div
//       variants={softReveal}
//       whileHover={{ y: -4, scale: 1.008 }}
//       transition={{ type: "spring", stiffness: 190, damping: 22 }}
//       className="relative overflow-hidden rounded-[18px] border border-[#9fb3ff]/14 bg-[#07080d]/86 shadow-[0_22px_82px_rgba(0,0,0,0.66),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:rounded-[24px]"
//     >
//       <img
//         src={image}
//         alt={bottomLabel}
//         className="h-[210px] w-full object-cover sm:h-[250px] lg:h-[280px]"
//       />
//       <div className="absolute inset-0 bg-gradient-to-t from-[#030305]/88 via-[#030305]/36 to-[#030305]/12" />
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(159,179,255,0.18),transparent_36%)]" />
//       <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
//         <div className="text-5xl font-black leading-none tracking-[-0.06em] text-[#eef3ff]/90 sm:text-7xl lg:text-8xl">
//           {bigValue}
//         </div>
//         <div className="mt-4 flex items-center gap-3 rounded-full border border-[#9fb3ff]/16 bg-black/52 px-4 py-2 shadow-[0_16px_44px_rgba(0,0,0,0.40)] backdrop-blur-2xl">
//           {icon}
//           <span className="text-sm font-bold text-[#e2ebff]/82 sm:text-base lg:text-lg">
//             {bottomLabel}
//           </span>
//         </div>
//       </div>
//     </motion.div>
//   )
// }

// const AgeValueCard = ({ label, value }) => {
//   return (
//     <motion.div
//       variants={softReveal}
//       whileHover={{ y: -3, scale: 1.012 }}
//       transition={{ duration: 0.16 }}
//       className="rounded-[18px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 py-6 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl"
//     >
//       <div className="text-5xl font-black leading-none tracking-[-0.06em] text-[#eef3ff]/90 sm:text-6xl">
//         {value}
//       </div>
//       <div className="mt-2 text-sm text-[#cbd8ff]/56 sm:text-base">{label}</div>
//     </motion.div>
//   )
// }

// const CategoryCard = ({ category, index }) => {
//   const accents = [
//     "from-[#11131a] via-[#080a10] to-[#030305]",
//     "from-[#101722] via-[#080a10] to-[#030305]",
//     "from-[#141625] via-[#080a10] to-[#030305]",
//     "from-[#0d1820] via-[#080a10] to-[#030305]",
//   ]
//   const accent = accents[index % accents.length]

//   return (
//     <motion.div
//       variants={softReveal}
//       whileHover={{ y: -5, scale: 1.014 }}
//       transition={{ type: "spring", stiffness: 210, damping: 22 }}
//       className={`group relative overflow-hidden rounded-[18px] border border-[#9fb3ff]/14 bg-gradient-to-br ${accent} p-4 shadow-[0_22px_76px_rgba(0,0,0,0.66),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:p-5`}
//     >
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(159,179,255,0.18),transparent_36%)] opacity-90" />
//       <div className="relative flex h-11 w-11 items-center justify-center rounded-[14px] border border-[#9fb3ff]/16 bg-[#9fb3ff]/9 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
//         <Sparkles className="h-5 w-5 text-[#b2c2ff]" />
//       </div>
//       <h3 className="relative mt-4 text-xl font-black tracking-[-0.045em] text-[#eef3ff]/90 sm:text-2xl">
//         {category.name}
//       </h3>
//       <p className="relative mt-2 text-sm leading-6 text-[#dce7ff]/58">
//         Category visibility aligned to this activity’s audience flow.
//       </p>
//     </motion.div>
//   )
// }

// const OpportunityCard = ({ item, index, onView }) => {
//   return (
//     <motion.div
//       variants={softReveal}
//       whileHover={{ y: -5, scale: 1.01 }}
//       transition={{ type: "spring", stiffness: 200, damping: 22 }}
//       className="group relative overflow-hidden rounded-[18px] border border-[#9fb3ff]/14 bg-[#07080d]/86 p-4 shadow-[0_22px_82px_rgba(0,0,0,0.66),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:rounded-[24px] sm:p-5"
//     >
//       <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(159,179,255,0.18),transparent_40%),linear-gradient(145deg,rgba(255,255,255,0.04),transparent_48%)]" />

//       <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
//         <div className="min-w-0">
//           <h3 className="text-2xl font-black uppercase tracking-[-0.045em] text-[#eef3ff]/90 sm:text-3xl">
//             {item.heading || "Untitled"}
//           </h3>
//           <p className="mt-3 max-w-[760px] text-sm leading-7 text-[#dce7ff]/66 sm:text-base">
//             {item.primaryDescription || "No primary description available."}
//           </p>
//         </div>

//         <div className="w-fit shrink-0 rounded-full border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#cbd8ff]/70 backdrop-blur-2xl">
//           Negotiable
//         </div>
//       </div>

//       <div className="relative mt-5">
//         <InfoTile value={item.sponsorMode || "Cash"} label="Sponsor Mode" />
//       </div>

//       <PrimaryButton onClick={onView} full className="relative mt-5">
//         View Details
//         <ArrowUpRight className="h-4 w-4" />
//       </PrimaryButton>
//     </motion.div>
//   )
// }

// const InfoTile = ({ value, label }) => {
//   return (
//     <div className="rounded-[16px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 py-4 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl">
//       <div className="text-lg font-black text-[#eef3ff]/90 sm:text-xl">{value}</div>
//       <div className="mt-1 text-xs text-[#cbd8ff]/48 sm:text-sm">{label}</div>
//     </div>
//   )
// }

// const PrimaryButton = ({
//   children,
//   onClick,
//   full = false,
//   size = "md",
//   className = "",
// }) => {
//   return (
//     <motion.button
//       whileHover={{ y: -2, scale: 1.015 }}
//       whileTap={{ scale: 0.98 }}
//       transition={{ duration: 0.16 }}
//       onClick={onClick}
//       className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#9fb3ff] font-black text-[#030305] shadow-[0_16px_42px_rgba(159,179,255,0.18)] transition hover:bg-[#cbd8ff] ${
//         full ? "w-full" : ""
//       } ${
//         size === "lg" ? "px-8 py-4 text-base" : "px-5 py-3 text-sm sm:px-6"
//       } ${className}`}
//     >
//       {children}
//     </motion.button>
//   )
// }

// const PageBackground = () => {
//   return (
//     <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
//       <div className="absolute inset-0 bg-[#030305]" />
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(159,179,255,0.16),transparent_34%),radial-gradient(circle_at_90%_20%,rgba(120,145,220,0.11),transparent_30%),radial-gradient(circle_at_0%_55%,rgba(95,120,190,0.10),transparent_34%)]" />
//       <div className="absolute inset-y-0 left-0 w-[58%] skew-x-[-12deg] bg-gradient-to-r from-transparent via-[#9fb3ff]/8 to-transparent blur-2xl" />
//       <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.16)_1px,transparent_0)] [background-size:28px_28px]" />
//       <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#10131c]/70 to-transparent" />
//     </div>
//   )
// }

// const formatDate = (dateValue) => {
//   if (!dateValue) return "N/A"
//   const date = new Date(dateValue)
//   if (Number.isNaN(date.getTime())) return dateValue

//   const day = String(date.getDate()).padStart(2, "0")
//   const month = String(date.getMonth() + 1).padStart(2, "0")
//   const year = date.getFullYear()
//   return `${day}/${month}/${year}`
// }

// const formatTime = (timeValue) => {
//   if (!timeValue) return "N/A"
//   return timeValue
// }

// export default CompleteDetailPage




import React, { useEffect, useMemo, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import {
  MapPin,
  CalendarDays,
  Clock3,
  Users,
  UserRound,
  X,
  BadgeIndianRupee,
  ArrowUpRight,
  ArrowLeft,
  Layers3,
  Sparkles,
  Crown,
  Gem,
  ShieldCheck,
  TicketCheck,
} from "lucide-react"
import api from "../api/api"

const easeOutExpo = [0.16, 1, 0.3, 1]

const pageReveal = {
  hidden: { opacity: 0, y: 14, scale: 0.992 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.34, ease: easeOutExpo },
  },
}

const softReveal = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: easeOutExpo },
  },
}

const staggerWrap = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0.01,
    },
  },
}

const CompleteDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [detail, setDetail] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [activeOpportunity, setActiveOpportunity] = useState(null)

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true)
        setError("")
        const res = await api.get(`/public/complete-detail/${id}`)
        if (res.data.success) {
          setDetail(res.data.data)
        } else {
          setError("Failed to fetch detail")
        }
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch detail")
      } finally {
        setLoading(false)
      }
    }

    if (id) fetchDetail()
  }, [id])

  useEffect(() => {
    const original = document.body.style.overflow
    if (activeOpportunity) document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = original
    }
  }, [activeOpportunity])

  const formattedDate = useMemo(() => formatDate(detail?.date), [detail?.date])
  const formattedTime = useMemo(() => formatTime(detail?.time), [detail?.time])

  const ageFrom =
    detail?.ageRange?.from ?? detail?.ageFrom ?? detail?.age?.from ?? "N/A"
  const ageTo =
    detail?.ageRange?.to ?? detail?.ageTo ?? detail?.age?.to ?? "N/A"

  if (loading) {
    return (
      <Shell>
        <StateCard
          title="Loading detail..."
          description="Fetching complete activity information."
          icon={Sparkles}
        />
      </Shell>
    )
  }

  if (error || !detail) {
    return (
      <Shell>
        <StateCard
          title="Complete Detail Page"
          description={error || "Detail not found"}
          icon={ShieldCheck}
          danger
        />
      </Shell>
    )
  }

  return (
    <div className="detail-ott-scroll min-h-screen overflow-x-hidden bg-[#030305] text-[#dce7ff] selection:bg-[#9fb3ff]/25 selection:text-white">
      <PageBackground />

      <AnimatePresence>
        {activeOpportunity && (
          <OpportunityModal
            item={activeOpportunity}
            onClose={() => setActiveOpportunity(null)}
            onInquiry={() => navigate("/inquiry")}
          />
        )}
      </AnimatePresence>

      <div className="relative z-10 mx-auto w-full max-w-[1780px] px-3 pb-10 pt-4 sm:px-5 lg:px-7 xl:px-10">
        <motion.section
          variants={pageReveal}
          initial="hidden"
          animate="visible"
          className="relative overflow-hidden rounded-[18px] border border-[#9fb3ff]/14 bg-[#07080d]/88 p-3 shadow-[0_24px_90px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:rounded-[24px] lg:p-4"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-24%,rgba(159,179,255,0.18),transparent_42%),linear-gradient(145deg,rgba(255,255,255,0.045),transparent_46%)]" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9fb3ff]/48 to-transparent" />

          <div className="relative mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="inline-flex items-center gap-2 rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-[#cbd8ff] shadow-[0_14px_40px_rgba(0,0,0,0.26)] backdrop-blur-2xl transition hover:bg-[#9fb3ff]/12 hover:text-[#eef3ff] sm:text-[11px]"
                >
                  <ArrowLeft className="h-3.5 w-3.5 text-[#9fb3ff]" />
                  Home
                </button>

                <div className="inline-flex items-center gap-2 rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#cbd8ff] backdrop-blur-2xl sm:text-[11px]">
                  <Crown className="h-3.5 w-3.5 text-[#9fb3ff]" />
                  Sponsorship Deck
                </div>
              </div>

              <p className="mt-2 max-w-2xl text-xs leading-5 text-[#cbd8ff]/56 sm:text-sm">
                Event visibility, audience profile, categories, and sponsorship
                opportunities.
              </p>
            </div>

            <PrimaryButton onClick={() => navigate("/inquiry")}>
              Inquiry Now
              <ArrowUpRight className="h-4 w-4" />
            </PrimaryButton>
          </div>

          <motion.div
            variants={staggerWrap}
            initial="hidden"
            animate="visible"
            className="grid gap-3"
          >
            <HeroImageCard
              image={detail.secondaryImage || detail.primaryImage}
              alt={detail.name}
              primary
              full
            />
          </motion.div>
        </motion.section>

        <motion.section
          variants={pageReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="relative mt-6 overflow-hidden rounded-[18px] border border-[#9fb3ff]/14 bg-[#07080d]/86 p-4 shadow-[0_22px_82px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:mt-8 sm:rounded-[24px] sm:p-5 lg:p-6"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_0%,rgba(159,179,255,0.14),transparent_34%)]" />

          <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.18em] text-[#cbd8ff]/72 backdrop-blur-2xl">
                <Sparkles className="h-3.5 w-3.5 text-[#9fb3ff]" />
                Complete Experience
              </div>

              <h1 className="mt-3 max-w-5xl text-3xl font-black leading-[1.02] tracking-[-0.06em] text-[#eef3ff]/90 sm:text-5xl lg:text-6xl xl:text-7xl">
                {detail.name}
              </h1>
            </div>

            <div className="grid gap-2 sm:grid-cols-3 lg:min-w-[620px]">
              <DetailMeta icon={MapPin} text={detail.destination || "N/A"} />
              <DetailMeta icon={CalendarDays} text={formattedDate} />
              <DetailMeta icon={Clock3} text={formattedTime} />
            </div>
          </div>
        </motion.section>

        <motion.section
          variants={pageReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="mt-4 grid gap-4 lg:grid-cols-[1.18fr_0.82fr]"
        >
          <InfoHeroCard
            image={detail.primaryImage || detail.primaryImage}
            bigValue={detail.footfall || "N/A"}
            bottomLabel="Expected Footfall"
            icon={<Users className="h-5 w-5 text-[#9fb3ff]" />}
          />

          <motion.div
            variants={softReveal}
            whileHover={{ y: -4, scale: 1.008 }}
            transition={{ type: "spring", stiffness: 190, damping: 22 }}
            className="relative overflow-hidden rounded-[18px] border border-[#9fb3ff]/14 bg-[#07080d]/86 p-4 shadow-[0_22px_82px_rgba(0,0,0,0.66),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:rounded-[24px] sm:p-5"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(159,179,255,0.16),transparent_42%)]" />

            <div className="relative flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-[14px] border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <UserRound className="h-5 w-5 text-[#9fb3ff]" />
              </div>
              <div>
                <h3 className="text-2xl font-black tracking-[-0.045em] text-[#eef3ff]/90 sm:text-3xl">
                  Age Range
                </h3>
                <p className="mt-0.5 text-sm text-[#cbd8ff]/52">
                  Audience age window
                </p>
              </div>
            </div>

            <div className="relative mt-5 grid grid-cols-2 gap-3">
              <AgeValueCard label="From" value={ageFrom} />
              <AgeValueCard label="To" value={ageTo} />
            </div>
          </motion.div>
        </motion.section>

        <CompactStorySection
          eyebrow="More About"
          title="Experience overview"
          icon={Gem}
        >
          <div className="rounded-[18px] border border-[#9fb3ff]/14 bg-[#07080d]/86 p-4 shadow-[0_20px_72px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:rounded-[24px] sm:p-5 lg:p-6">
            <p className="text-sm leading-7 text-[#dce7ff]/70 sm:text-base lg:text-lg lg:leading-8">
              {detail.description || "No description available."}
            </p>
          </div>
        </CompactStorySection>

        <CompactStorySection
          eyebrow="Audience"
          title="Audience characteristics"
          icon={Users}
        >
          <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[18px] border border-[#9fb3ff]/14 bg-[#07080d]/86 p-4 shadow-[0_20px_72px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:rounded-[24px] sm:p-5">
              <div className="flex flex-wrap gap-2.5">
                {(detail.audiences || []).length ? (
                  detail.audiences.map((item, index) => (
                    <motion.span
                      key={`${item}-${index}`}
                      whileHover={{ y: -2, scale: 1.015 }}
                      transition={{ duration: 0.16 }}
                      className="rounded-full border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 py-2 text-sm font-bold text-[#e2ebff]/76 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl"
                    >
                      {item}
                    </motion.span>
                  ))
                ) : (
                  <span className="text-[#cbd8ff]/45">
                    No audience characteristics available.
                  </span>
                )}
              </div>
            </div>

            <motion.div
              whileHover={{ y: -4, scale: 1.008 }}
              transition={{ type: "spring", stiffness: 190, damping: 22 }}
              className="overflow-hidden rounded-[18px] border border-[#9fb3ff]/14 bg-[#07080d]/86 p-2 shadow-[0_20px_72px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:rounded-[24px]"
            >
              <div className="relative overflow-hidden rounded-[14px] sm:rounded-[20px]">
                <img
                  src={detail.secondaryImage || detail.primaryImage}
                  alt={detail.destination}
                  className="h-[170px] w-full object-cover sm:h-[220px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030305]/82 via-[#030305]/12 to-transparent" />
              </div>
              <PrimaryButton
                onClick={() => navigate("/inquiry")}
                full
                className="mt-3"
              >
                Get Direction
                <ArrowUpRight className="h-4 w-4" />
              </PrimaryButton>
            </motion.div>
          </div>
        </CompactStorySection>

        <motion.section
          variants={pageReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="mt-7 rounded-[18px] border border-[#9fb3ff]/14 bg-[#07080d]/86 p-4 shadow-[0_22px_82px_rgba(0,0,0,0.66),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:mt-9 sm:rounded-[24px] sm:p-5 lg:p-6"
        >
          <SectionHeader
            eyebrow="Categories"
            title="Sponsorship Categories"
            icon={Layers3}
          />

          {(detail.sponsorshipCategories || []).length ? (
            <motion.div
              variants={staggerWrap}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.08 }}
              className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
            >
              {detail.sponsorshipCategories.map((category, index) => (
                <CategoryCard
                  key={category._id}
                  category={category}
                  index={index}
                />
              ))}
            </motion.div>
          ) : (
            <p className="mt-4 text-[#cbd8ff]/45">
              No sponsorship categories available.
            </p>
          )}
        </motion.section>

        <motion.section
          variants={pageReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="mt-7 sm:mt-9"
        >
          <SectionHeader
            eyebrow="Opportunities"
            title="Sponsorship Opportunities"
            icon={TicketCheck}
          />

          {(detail.sponsorshipOpportunities || []).length ? (
            <motion.div
              variants={staggerWrap}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.08 }}
              className="mt-4 grid gap-4 xl:grid-cols-2"
            >
              {detail.sponsorshipOpportunities.map((item, index) => (
                <OpportunityCard
                  key={index}
                  item={item}
                  index={index}
                  onView={() => setActiveOpportunity(item)}
                />
              ))}
            </motion.div>
          ) : (
            <p className="mt-4 text-[#cbd8ff]/45">
              No sponsorship opportunities available.
            </p>
          )}
        </motion.section>

        <motion.div
          variants={softReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="mt-8 flex justify-center sm:mt-10"
        >
          <PrimaryButton onClick={() => navigate("/inquiry")} size="lg">
            Inquiry
            <ArrowUpRight className="h-5 w-5" />
          </PrimaryButton>
        </motion.div>
      </div>

      <style>{`
        html { scroll-behavior: smooth; }

        .detail-ott-scroll {
          -webkit-font-smoothing: antialiased;
          text-rendering: geometricPrecision;
        }

        .detail-ott-scroll * { -webkit-tap-highlight-color: transparent; }

        .detail-ott-scrollbar::-webkit-scrollbar {
          height: 7px;
          width: 7px;
        }

        .detail-ott-scrollbar::-webkit-scrollbar-track {
          background: rgba(159,179,255,0.08);
          border-radius: 999px;
        }

        .detail-ott-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, rgba(159,179,255,0.88), rgba(255,255,255,0.20));
          border-radius: 999px;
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
      `}</style>
    </div>
  )
}

const Shell = ({ children }) => {
  return (
    <div className="detail-ott-scroll min-h-screen overflow-x-hidden bg-[#030305] text-[#dce7ff] selection:bg-[#9fb3ff]/25 selection:text-white">
      <PageBackground />
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1500px] items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        {children}
      </div>
    </div>
  )
}

const StateCard = ({ title, description, icon: Icon, danger = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.992 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.34, ease: easeOutExpo }}
      className="w-full max-w-2xl rounded-[22px] border border-[#9fb3ff]/14 bg-[#07080d]/88 p-8 text-center shadow-[0_24px_90px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl"
    >
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 text-[#9fb3ff]">
        <Icon className="h-6 w-6" />
      </div>
      <h1 className="mt-5 text-3xl font-black tracking-[-0.04em] text-[#eef3ff]/90 sm:text-4xl">
        {title}
      </h1>
      <p
        className={`mt-3 text-sm leading-7 sm:text-base ${
          danger ? "text-rose-300" : "text-[#cbd8ff]/58"
        }`}
      >
        {description}
      </p>
    </motion.div>
  )
}

const HeroImageCard = ({ image, alt, primary = false, full = false }) => {
  return (
    <motion.div
      variants={softReveal}
      whileHover={{ y: -4, scale: 1.008 }}
      transition={{ type: "spring", stiffness: 190, damping: 22 }}
      className="group relative overflow-hidden rounded-[14px] bg-[#07080d] shadow-[0_22px_70px_rgba(0,0,0,0.72)] sm:rounded-[18px]"
    >
      <img
        src={image}
        alt={alt}
        className={`${
          full
            ? "h-[290px] sm:h-[390px] lg:h-[520px]"
            : primary
            ? "h-[280px] sm:h-[360px] lg:h-[460px]"
            : "h-[220px] sm:h-[360px] lg:h-[460px]"
        } w-full object-cover transition duration-500 group-hover:scale-[1.035]`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#030305]/70 via-[#030305]/8 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(159,179,255,0.18),transparent_36%)]" />
    </motion.div>
  )
}

const CompactStorySection = ({ eyebrow, title, icon: Icon, children }) => {
  return (
    <motion.section
      variants={pageReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      className="mt-7 sm:mt-9"
    >
      <div className="mb-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#cbd8ff]/72 backdrop-blur-2xl sm:text-[11px]">
          <Icon className="h-3.5 w-3.5 text-[#9fb3ff]" />
          {eyebrow}
        </div>
        <h2 className="mt-2 text-2xl font-black tracking-[-0.045em] text-[#eef3ff]/90 sm:text-4xl">
          {title}
        </h2>
      </div>
      {children}
    </motion.section>
  )
}

const SectionHeader = ({ eyebrow, title, icon: Icon }) => {
  return (
    <div>
      <div className="inline-flex items-center gap-2 rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#cbd8ff]/72 backdrop-blur-2xl sm:text-[11px]">
        <Icon className="h-3.5 w-3.5 text-[#9fb3ff]" />
        {eyebrow}
      </div>
      <h2 className="mt-2 text-2xl font-black tracking-[-0.045em] text-[#eef3ff]/90 sm:text-4xl lg:text-5xl">
        {title}
      </h2>
    </div>
  )
}

const OpportunityModal = ({ item, onClose, onInquiry }) => {
  const deliverables = item?.deliverables || []

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-[140] flex items-center justify-center bg-black/82 p-3 backdrop-blur-lg sm:p-4"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 8 }}
        transition={{ duration: 0.24, ease: easeOutExpo }}
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[20px] border border-[#9fb3ff]/14 bg-[#07080d] shadow-[0_34px_110px_rgba(0,0,0,0.78),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:rounded-[26px]"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-12%,rgba(159,179,255,0.18),transparent_42%),linear-gradient(145deg,rgba(255,255,255,0.04),transparent_48%)]" />

        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 text-[#e7eeff] shadow-[0_16px_42px_rgba(0,0,0,0.44)] backdrop-blur-2xl transition hover:bg-[#9fb3ff]/12"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="detail-ott-scrollbar relative overflow-y-auto px-4 py-5 sm:px-7 sm:py-7">
          <div className="pr-12 lg:pr-14">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.18em] text-[#cbd8ff]/72 backdrop-blur-2xl">
              <BadgeIndianRupee className="h-3.5 w-3.5 text-[#9fb3ff]" />
              Opportunity Details
            </div>
            <h3 className="mt-4 text-3xl font-black uppercase tracking-[-0.05em] text-[#eef3ff]/90 sm:text-4xl lg:text-5xl">
              {item.heading || "Untitled"}
            </h3>
            <p className="mt-3 max-w-4xl text-sm leading-7 text-[#dce7ff]/68 sm:text-base sm:leading-8">
              {item.secondaryDescription ||
                item.primaryDescription ||
                "No details available."}
            </p>
          </div>

          <div className="mt-6 border-t border-[#9fb3ff]/12 pt-5">
            <h4 className="text-2xl font-black tracking-[-0.035em] text-[#eef3ff]/90 sm:text-3xl">
              Deliverables
            </h4>

            {deliverables.length ? (
              <div className="mt-4 overflow-hidden rounded-[18px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl">
                <div className="hidden grid-cols-[1.3fr_120px] gap-4 border-b border-[#9fb3ff]/12 px-5 py-3 text-sm font-bold text-[#cbd8ff]/56 md:grid">
                  <div>Description</div>
                  <div>Qty</div>
                </div>

                <div className="detail-ott-scrollbar max-h-[360px] overflow-y-auto p-4">
                  <div className="space-y-3">
                    {deliverables.map((row, index) => (
                      <div
                        key={index}
                        className="grid gap-3 md:grid-cols-[1.3fr_120px] md:gap-4"
                      >
                        <div className="rounded-[14px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 py-3 text-sm font-semibold text-[#e2ebff]/80 backdrop-blur-xl sm:text-base">
                          {row.name ||
                            row.text ||
                            row.description ||
                            "Deliverable"}
                        </div>
                        <div className="rounded-[14px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 py-3 text-center text-sm font-semibold text-[#e2ebff]/80 backdrop-blur-xl sm:text-base">
                          <span className="mr-2 text-[10px] uppercase tracking-[0.14em] text-[#cbd8ff]/40 md:hidden">
                            Qty
                          </span>
                          {row.quantity || 0}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <p className="mt-4 text-[#cbd8ff]/45">
                No deliverables available.
              </p>
            )}
          </div>

          <div className="mt-6 flex flex-col gap-4 border-t border-[#9fb3ff]/12 pt-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-4xl font-black tracking-[-0.05em] text-[#eef3ff]/90 sm:text-5xl">
                ₹ {item.totalAmount || 0}
              </div>
              <div className="mt-1 text-sm text-[#cbd8ff]/52 sm:text-base">
                Total Payable
              </div>
            </div>

            <PrimaryButton onClick={onInquiry} size="lg">
              Inquiry
              <ArrowUpRight className="h-5 w-5" />
            </PrimaryButton>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

const DetailMeta = ({ icon: Icon, text }) => {
  return (
    <motion.div
      variants={softReveal}
      whileHover={{ y: -2, scale: 1.006 }}
      transition={{ duration: 0.16 }}
      className="flex min-w-0 items-center gap-3 rounded-full border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 py-3 text-sm font-bold text-[#e2ebff]/76 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl"
    >
      <Icon className="h-4 w-4 shrink-0 text-[#9fb3ff]" />
      <span className="min-w-0 truncate">{text}</span>
    </motion.div>
  )
}

const InfoHeroCard = ({ image, bigValue, bottomLabel, icon }) => {
  return (
    <motion.div
      variants={softReveal}
      whileHover={{ y: -4, scale: 1.008 }}
      transition={{ type: "spring", stiffness: 190, damping: 22 }}
      className="relative overflow-hidden rounded-[18px] border border-[#9fb3ff]/14 bg-[#07080d]/86 shadow-[0_22px_82px_rgba(0,0,0,0.66),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:rounded-[24px]"
    >
      <img
        src={image}
        alt={bottomLabel}
        className="h-[210px] w-full object-cover sm:h-[250px] lg:h-[280px]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#030305]/88 via-[#030305]/36 to-[#030305]/12" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(159,179,255,0.18),transparent_36%)]" />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <div className="text-5xl font-black leading-none tracking-[-0.06em] text-[#eef3ff]/90 sm:text-7xl lg:text-8xl">
          {bigValue}
        </div>
        <div className="mt-4 flex items-center gap-3 rounded-full border border-[#9fb3ff]/16 bg-black/52 px-4 py-2 shadow-[0_16px_44px_rgba(0,0,0,0.40)] backdrop-blur-2xl">
          {icon}
          <span className="text-sm font-bold text-[#e2ebff]/82 sm:text-base lg:text-lg">
            {bottomLabel}
          </span>
        </div>
      </div>
    </motion.div>
  )
}

const AgeValueCard = ({ label, value }) => {
  return (
    <motion.div
      variants={softReveal}
      whileHover={{ y: -3, scale: 1.012 }}
      transition={{ duration: 0.16 }}
      className="rounded-[18px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 py-6 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl"
    >
      <div className="text-5xl font-black leading-none tracking-[-0.06em] text-[#eef3ff]/90 sm:text-6xl">
        {value}
      </div>
      <div className="mt-2 text-sm text-[#cbd8ff]/56 sm:text-base">
        {label}
      </div>
    </motion.div>
  )
}

const CategoryCard = ({ category, index }) => {
  const accents = [
    "from-[#11131a] via-[#080a10] to-[#030305]",
    "from-[#101722] via-[#080a10] to-[#030305]",
    "from-[#141625] via-[#080a10] to-[#030305]",
    "from-[#0d1820] via-[#080a10] to-[#030305]",
  ]
  const accent = accents[index % accents.length]

  return (
    <motion.div
      variants={softReveal}
      whileHover={{ y: -5, scale: 1.014 }}
      transition={{ type: "spring", stiffness: 210, damping: 22 }}
      className={`group relative overflow-hidden rounded-[18px] border border-[#9fb3ff]/14 bg-gradient-to-br ${accent} p-4 shadow-[0_22px_76px_rgba(0,0,0,0.66),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:p-5`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(159,179,255,0.18),transparent_36%)] opacity-90" />
      <div className="relative flex h-11 w-11 items-center justify-center rounded-[14px] border border-[#9fb3ff]/16 bg-[#9fb3ff]/9 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
        <Sparkles className="h-5 w-5 text-[#b2c2ff]" />
      </div>
      <h3 className="relative mt-4 text-xl font-black tracking-[-0.045em] text-[#eef3ff]/90 sm:text-2xl">
        {category.name}
      </h3>
      <p className="relative mt-2 text-sm leading-6 text-[#dce7ff]/58">
        Category visibility aligned to this activity’s audience flow.
      </p>
    </motion.div>
  )
}

const OpportunityCard = ({ item, index, onView }) => {
  return (
    <motion.div
      variants={softReveal}
      whileHover={{ y: -5, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
      className="group relative overflow-hidden rounded-[18px] border border-[#9fb3ff]/14 bg-[#07080d]/86 p-4 shadow-[0_22px_82px_rgba(0,0,0,0.66),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:rounded-[24px] sm:p-5"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(159,179,255,0.18),transparent_40%),linear-gradient(145deg,rgba(255,255,255,0.04),transparent_48%)]" />

      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h3 className="text-2xl font-black uppercase tracking-[-0.045em] text-[#eef3ff]/90 sm:text-3xl">
            {item.heading || "Untitled"}
          </h3>
          <p className="mt-3 max-w-[760px] text-sm leading-7 text-[#dce7ff]/66 sm:text-base">
            {item.primaryDescription || "No primary description available."}
          </p>
        </div>

        <div className="w-fit shrink-0 rounded-full border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#cbd8ff]/70 backdrop-blur-2xl">
          Negotiable
        </div>
      </div>

      <div className="relative mt-5">
        <InfoTile value={item.sponsorMode || "Cash"} label="Sponsor Mode" />
      </div>

      <PrimaryButton onClick={onView} full className="relative mt-5">
        View Details
        <ArrowUpRight className="h-4 w-4" />
      </PrimaryButton>
    </motion.div>
  )
}

const InfoTile = ({ value, label }) => {
  return (
    <div className="rounded-[16px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 py-4 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl">
      <div className="text-lg font-black text-[#eef3ff]/90 sm:text-xl">
        {value}
      </div>
      <div className="mt-1 text-xs text-[#cbd8ff]/48 sm:text-sm">
        {label}
      </div>
    </div>
  )
}

const PrimaryButton = ({
  children,
  onClick,
  full = false,
  size = "md",
  className = "",
}) => {
  return (
    <motion.button
      whileHover={{ y: -2, scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.16 }}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#9fb3ff] font-black text-[#030305] shadow-[0_16px_42px_rgba(159,179,255,0.18)] transition hover:bg-[#cbd8ff] ${
        full ? "w-full" : ""
      } ${
        size === "lg" ? "px-8 py-4 text-base" : "px-5 py-3 text-sm sm:px-6"
      } ${className}`}
    >
      {children}
    </motion.button>
  )
}

const PageBackground = () => {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[#030305]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(159,179,255,0.16),transparent_34%),radial-gradient(circle_at_90%_20%,rgba(120,145,220,0.11),transparent_30%),radial-gradient(circle_at_0%_55%,rgba(95,120,190,0.10),transparent_34%)]" />
      <div className="absolute inset-y-0 left-0 w-[58%] skew-x-[-12deg] bg-gradient-to-r from-transparent via-[#9fb3ff]/8 to-transparent blur-2xl" />
      <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.16)_1px,transparent_0)] [background-size:28px_28px]" />
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#10131c]/70 to-transparent" />
    </div>
  )
}

const formatDate = (dateValue) => {
  if (!dateValue) return "N/A"
  const date = new Date(dateValue)
  if (Number.isNaN(date.getTime())) return dateValue

  const day = String(date.getDate()).padStart(2, "0")
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const year = date.getFullYear()
  return `${day}/${month}/${year}`
}

const formatTime = (timeValue) => {
  if (!timeValue) return "N/A"
  return timeValue
}

export default CompleteDetailPage