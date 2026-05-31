














// import React, { useEffect, useMemo, useState } from "react"
// import {
//   ChevronRight,
//   ChevronLeft,
//   MessageCircle,
//   CircleHelp,
//   Star,
//   CalendarDays,
//   Sparkles,
//   CheckCircle2,
//   LockKeyhole,
//   X,
// } from "lucide-react"
// import { useNavigate } from "react-router-dom"
// import api from "../api/api"
// import { useAuth } from "../context/AuthContext"

// const WHATSAPP_NUMBER = "916282779520"

// const STEP_TITLES = [
//   "Brand Info",
//   "Audience",
//   "Goals",
//   "Stage",
//   "Budget",
//   "Preferences",
// ]

// const BUSINESS_TYPES = [
//   "Travel Agency",
//   "Cafe / Restaurant",
//   "Fashion Brand",
//   "Education Brand",
//   "Healthcare Brand",
//   "Real Estate",
//   "Tech / Startup",
//   "Lifestyle Brand",
// ]

// const AUDIENCE_TYPES = [
//   "B2C (Consumer Focused)",
//   "B2B (Business Focused)",
//   "Mixed Audience",
// ]

// const AUDIENCE_GROUPS = [
//   "Youth",
//   "Families",
//   "Couples",
//   "Professionals",
//   "Students",
//   "Premium Buyers",
//   "Tourists",
//   "Business Owners",
// ]

// const GOALS = [
//   "Brand Awareness",
//   "Lead Generation",
//   "Sales Promotion",
//   "Audience Engagement",
//   "Product Launch Visibility",
//   "Premium Positioning",
// ]

// const BRAND_STAGES = [
//   "New Brand",
//   "Growing Brand",
//   "Established Brand",
//   "Premium / Mature Brand",
// ]

// const BUDGET_RANGES = [
//   "Below ₹50,000",
//   "₹50,000 - ₹1,00,000",
//   "₹1,00,000 - ₹2,50,000",
//   "₹2,50,000 - ₹5,00,000",
//   "Above ₹5,00,000",
// ]

// const PREFERRED_ACTIVITIES = ["Events", "Workshops", "Competitions"]

// const PREFERRED_DESTINATIONS = [
//   "Kochi",
//   "Thrissur",
//   "Bengaluru",
//   "Chennai",
//   "Coimbatore",
//   "Kozhikode",
//   "Ernakulam",
// ]

// const InquiryPage = () => {
//   const navigate = useNavigate()
//   const { isAuthenticated, role, name, email, phone } = useAuth()

//   const [step, setStep] = useState(0)
//   const [loadingMeta, setLoadingMeta] = useState(true)
//   const [submitting, setSubmitting] = useState(false)
//   const [message, setMessage] = useState("")

//   const [bookingMessage, setBookingMessage] = useState("")
//   const [bookingSubmitting, setBookingSubmitting] = useState(false)
//   const [bookingSuccessModal, setBookingSuccessModal] = useState(false)
//   const [confirmedBooking, setConfirmedBooking] = useState(null)

//   const [meta, setMeta] = useState({
//     reviews: [],
//     questionAnswers: [],
//     schedules: [],
//   })

//   const [form, setForm] = useState({
//     brandName: "",
//     businessType: "",
//     targetAudienceType: "",
//     audienceGroups: [],
//     goals: [],
//     brandStage: "",
//     budgetRange: "",
//     preferredActivities: [],
//     preferredDestinations: [],
//   })

//   const [bookingForm, setBookingForm] = useState({
//     bookingMonthNumber: "",
//     bookingMonthLabel: "",
//     bookingYear: "",
//     bookingDate: "",
//   })

//   useEffect(() => {
//     const fetchMeta = async () => {
//       try {
//         setLoadingMeta(true)
//         const res = await api.get("/public/inquiry-meta")

//         if (res.data.success) {
//           setMeta(
//             res.data.data || {
//               reviews: [],
//               questionAnswers: [],
//               schedules: [],
//             }
//           )
//         }
//       } catch (error) {
//         console.log(error)
//       } finally {
//         setLoadingMeta(false)
//       }
//     }

//     fetchMeta()
//   }, [])

//   const selectedSchedule = useMemo(() => {
//     return (
//       meta.schedules.find(
//         (item) =>
//           Number(item.monthNumber) === Number(bookingForm.bookingMonthNumber) &&
//           Number(item.year) === Number(bookingForm.bookingYear)
//       ) || null
//     )
//   }, [meta.schedules, bookingForm.bookingMonthNumber, bookingForm.bookingYear])

//   const completionPercent = useMemo(() => {
//     return Math.round(((step + 1) / STEP_TITLES.length) * 100)
//   }, [step])

//   const isClientLoggedIn = isAuthenticated && role === "client"

//   const handleInput = (key, value) => {
//     setForm((prev) => ({
//       ...prev,
//       [key]: value,
//     }))
//   }

//   const handleMultiToggle = (key, value) => {
//     setForm((prev) => {
//       const exists = prev[key].includes(value)

//       return {
//         ...prev,
//         [key]: exists
//           ? prev[key].filter((item) => item !== value)
//           : [...prev[key], value],
//       }
//     })
//   }

//   const validateStep = () => {
//     if (step === 0) {
//       if (!form.brandName.trim()) return "Brand name is required"
//       if (!form.businessType) return "Business type is required"
//       if (!form.targetAudienceType) return "Target audience type is required"
//     }

//     if (step === 1) {
//       if (!form.audienceGroups.length) return "Select at least one audience group"
//     }

//     if (step === 2) {
//       if (!form.goals.length) return "Select at least one goal"
//     }

//     if (step === 3) {
//       if (!form.brandStage) return "Select your brand stage"
//     }

//     if (step === 4) {
//       if (!form.budgetRange) return "Select budget range"
//     }

//     if (step === 5) {
//       if (!form.preferredActivities.length) {
//         return "Select at least one preferred activity"
//       }
//     }

//     return ""
//   }

//   const handleNext = () => {
//     const error = validateStep()

//     if (error) {
//       setMessage(error)
//       return
//     }

//     setMessage("")

//     if (step < 5) {
//       setStep((prev) => prev + 1)
//     }
//   }

//   const handlePrev = () => {
//     setMessage("")

//     if (step > 0) {
//       setStep((prev) => prev - 1)
//     }
//   }

//   const buildWhatsappMessage = (payload) => {
//     return `Hello, I would like to make an inquiry.

// Brand Name: ${payload.brandName}
// Business Type: ${payload.businessType}
// Target Audience Type: ${payload.targetAudienceType}
// Audience Groups: ${payload.audienceGroups.join(", ")}
// Goals: ${payload.goals.join(", ")}
// Brand Stage: ${payload.brandStage}
// Budget Range: ${payload.budgetRange}
// Preferred Activities: ${payload.preferredActivities.join(", ")}
// Preferred Destinations: ${payload.preferredDestinations.join(", ")}
// `
//   }

//   const handleSubmitAndWhatsapp = async () => {
//     const error = validateStep()

//     if (error) {
//       setMessage(error)
//       return
//     }

//     try {
//       setSubmitting(true)
//       setMessage("")

//       const payload = { ...form }

//       const res = await api.post("/public/inquiry", payload)

//       if (res.data.success) {
//         const whatsappText = buildWhatsappMessage(payload)
//         const encodedText = encodeURIComponent(whatsappText)

//         window.open(
//           `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`,
//           "_blank"
//         )

//         setMessage("Inquiry saved successfully")
//       }
//     } catch (error) {
//       setMessage(error.response?.data?.message || "Failed to submit inquiry")
//     } finally {
//       setSubmitting(false)
//     }
//   }

//   const handleBookingSubmit = async () => {
//     if (!isClientLoggedIn) {
//       setBookingMessage("Please login as client to book a slot")
//       return
//     }

//     if (
//       !bookingForm.bookingMonthNumber ||
//       !bookingForm.bookingMonthLabel ||
//       !bookingForm.bookingYear ||
//       !bookingForm.bookingDate
//     ) {
//       setBookingMessage("Please select month and date")
//       return
//     }

//     try {
//       setBookingSubmitting(true)
//       setBookingMessage("")

//       const payload = {
//         bookingMonthNumber: Number(bookingForm.bookingMonthNumber),
//         bookingMonthLabel: bookingForm.bookingMonthLabel,
//         bookingYear: Number(bookingForm.bookingYear),
//         bookingDate: Number(bookingForm.bookingDate),
//       }

//       const res = await api.post("/public/booking", payload)

//       if (res.data.success) {
//         setConfirmedBooking({
//           day: bookingForm.bookingDate,
//           month: bookingForm.bookingMonthLabel,
//           year: bookingForm.bookingYear,
//           email,
//           emailSent: res.data.emailSent,
//         })

//         setBookingSuccessModal(true)
//         setBookingMessage("")

//         setBookingForm({
//           bookingMonthNumber: "",
//           bookingMonthLabel: "",
//           bookingYear: "",
//           bookingDate: "",
//         })
//       }
//     } catch (error) {
//       setBookingMessage(error.response?.data?.message || "Failed to save booking")
//     } finally {
//       setBookingSubmitting(false)
//     }
//   }

//   return (
//     <div className="min-h-screen overflow-x-hidden bg-[#030305] text-[#dce7ff] selection:bg-[#9fb3ff]/25 selection:text-white">
//       <PageBackground />

//       {bookingSuccessModal && confirmedBooking && (
//         <BookingSuccessModal
//           booking={confirmedBooking}
//           onClose={() => setBookingSuccessModal(false)}
//         />
//       )}

//       <div className="relative z-10 mx-auto w-full max-w-[1540px] px-3 pb-12 pt-5 sm:px-5 lg:px-8">
//         <section className="relative overflow-hidden rounded-[22px] border border-[#9fb3ff]/14 bg-[#07080d]/88 p-4 shadow-[0_24px_90px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:p-5 lg:p-6">
//           <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-18%,rgba(159,179,255,0.18),transparent_44%),linear-gradient(145deg,rgba(255,255,255,0.04),transparent_48%)]" />
//           <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9fb3ff]/48 to-transparent" />

//           <div className="relative mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
//             <div>
//               <div className="inline-flex items-center gap-2 rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#cbd8ff] backdrop-blur-2xl">
//                 <Sparkles className="h-3.5 w-3.5 text-[#9fb3ff]" />
//                 Enquiry
//               </div>

//               <h1 className="mt-3 text-3xl font-black leading-tight tracking-[-0.055em] text-[#eef3ff]/90 sm:text-4xl lg:text-5xl">
//                 Quick Enquiry
//               </h1>
//             </div>

//             <div className="min-w-[170px] rounded-[18px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
//               <div className="flex items-center justify-between gap-3">
//                 <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#cbd8ff]/46">
//                   Progress
//                 </span>
//                 <span className="text-sm font-black text-[#eef3ff]/88">
//                   {completionPercent}%
//                 </span>
//               </div>

//               <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-black/45">
//                 <div
//                   className="h-full rounded-full bg-[#9fb3ff] transition-all duration-300"
//                   style={{ width: `${completionPercent}%` }}
//                 />
//               </div>
//             </div>
//           </div>

//           <div className="relative overflow-hidden rounded-[20px] border border-[#9fb3ff]/14 bg-[#030305]/48 p-4 shadow-[0_20px_72px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-5">
//             <StepTimeline step={step} />

//             <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
//               <div>
//                 <h2 className="text-2xl font-black tracking-[-0.045em] text-[#eef3ff]/90 sm:text-3xl">
//                   {step === 0 && "Brand Info"}
//                   {step === 1 && "Target Audience"}
//                   {step === 2 && "Marketing Goals"}
//                   {step === 3 && "Brand Stage"}
//                   {step === 4 && "Budget Planning"}
//                   {step === 5 && "Preferences"}
//                 </h2>

//                 <p className="text-sm text-[#cbd8ff]/50">
//                   Fill this step and continue.
//                 </p>
//               </div>

//               <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#cbd8ff]/40">
//                 Step {step + 1} / 6
//               </div>
//             </div>

//             <div className="mt-5 space-y-4">
//               {step === 0 && (
//                 <>
//                   <InputField
//                     label="Brand Name"
//                     value={form.brandName}
//                     onChange={(e) => handleInput("brandName", e.target.value)}
//                     placeholder="Enter brand name"
//                   />

//                   <div className="grid gap-3 md:grid-cols-2">
//                     <SelectField
//                       label="Business Type"
//                       value={form.businessType}
//                       onChange={(e) => handleInput("businessType", e.target.value)}
//                       options={BUSINESS_TYPES}
//                     />

//                     <SelectField
//                       label="Audience Type"
//                       value={form.targetAudienceType}
//                       onChange={(e) =>
//                         handleInput("targetAudienceType", e.target.value)
//                       }
//                       options={AUDIENCE_TYPES}
//                     />
//                   </div>
//                 </>
//               )}

//               {step === 1 && (
//                 <ChoiceGrid
//                   label="Audience Groups"
//                   options={AUDIENCE_GROUPS}
//                   selected={form.audienceGroups}
//                   onToggle={(value) => handleMultiToggle("audienceGroups", value)}
//                 />
//               )}

//               {step === 2 && (
//                 <ChoiceGrid
//                   label="Goals"
//                   options={GOALS}
//                   selected={form.goals}
//                   onToggle={(value) => handleMultiToggle("goals", value)}
//                 />
//               )}

//               {step === 3 && (
//                 <ChoiceGrid
//                   label="Brand Stage"
//                   options={BRAND_STAGES}
//                   selected={form.brandStage ? [form.brandStage] : []}
//                   onToggle={(value) => handleInput("brandStage", value)}
//                   single
//                 />
//               )}

//               {step === 4 && (
//                 <ChoiceGrid
//                   label="Budget Range"
//                   options={BUDGET_RANGES}
//                   selected={form.budgetRange ? [form.budgetRange] : []}
//                   onToggle={(value) => handleInput("budgetRange", value)}
//                   single
//                 />
//               )}

//               {step === 5 && (
//                 <>
//                   <ChoiceGrid
//                     label="Preferred Activities"
//                     options={PREFERRED_ACTIVITIES}
//                     selected={form.preferredActivities}
//                     onToggle={(value) =>
//                       handleMultiToggle("preferredActivities", value)
//                     }
//                   />

//                   <ChoiceGrid
//                     label="Preferred Destinations"
//                     options={PREFERRED_DESTINATIONS}
//                     selected={form.preferredDestinations}
//                     onToggle={(value) =>
//                       handleMultiToggle("preferredDestinations", value)
//                     }
//                   />
//                 </>
//               )}
//             </div>

//             {message && (
//               <div className="mt-4 rounded-[16px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 py-3 text-sm font-semibold text-[#e2ebff]/76">
//                 {message}
//               </div>
//             )}

//             <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-end">
//               {step > 0 && (
//                 <SecondaryButton onClick={handlePrev}>
//                   <ChevronLeft className="h-4 w-4" />
//                   Previous
//                 </SecondaryButton>
//               )}

//               {step < 5 ? (
//                 <PrimaryButton onClick={handleNext}>
//                   Next
//                   <ChevronRight className="h-4 w-4" />
//                 </PrimaryButton>
//               ) : (
//                 <PrimaryButton onClick={handleSubmitAndWhatsapp} disabled={submitting}>
//                   {submitting ? "Submitting..." : "Submit & WhatsApp"}
//                   <MessageCircle className="h-4 w-4" />
//                 </PrimaryButton>
//               )}
//             </div>
//           </div>
//         </section>

//         <section className="relative mt-6 overflow-hidden rounded-[22px] border border-[#9fb3ff]/14 bg-[#07080d]/88 p-4 shadow-[0_22px_82px_rgba(0,0,0,0.66),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:p-5 lg:p-6">
//           <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-18%,rgba(159,179,255,0.16),transparent_44%)]" />
//           <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9fb3ff]/42 to-transparent" />

//           <div className="relative mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//             <div>
//               <div className="inline-flex items-center gap-2 rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#cbd8ff]/72">
//                 <CalendarDays className="h-3.5 w-3.5 text-[#9fb3ff]" />
//                 Booking
//               </div>

//               <h2 className="mt-3 text-2xl font-black tracking-[-0.045em] text-[#eef3ff]/90 sm:text-4xl">
//                 Book Your Slot
//               </h2>
//             </div>

//             {isClientLoggedIn ? (
//               <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 py-2 text-sm font-bold text-[#e2ebff]/74">
//                 <CheckCircle2 className="h-4 w-4 text-[#9fb3ff]" />
//                 {name || "Client"}
//               </div>
//             ) : (
//               <button
//                 type="button"
//                 onClick={() => navigate("/login")}
//                 className="inline-flex w-fit items-center gap-2 rounded-full border border-[#9fb3ff]/14 bg-[#9fb3ff] px-5 py-2.5 text-sm font-black text-[#030305] shadow-[0_16px_42px_rgba(159,179,255,0.18)] transition hover:bg-[#cbd8ff]"
//               >
//                 <LockKeyhole className="h-4 w-4" />
//                 Login to Book
//               </button>
//             )}
//           </div>

//           <div className="relative grid gap-4 lg:grid-cols-[0.9fr_1.1fr_auto] lg:items-end">
//             <SelectField
//               label="Month"
//               value={
//                 bookingForm.bookingMonthNumber && bookingForm.bookingYear
//                   ? `${bookingForm.bookingMonthNumber}-${bookingForm.bookingYear}`
//                   : ""
//               }
//               onChange={(e) => {
//                 const value = e.target.value
//                 const [monthNumber, year] = value.split("-")
//                 const selected = meta.schedules.find(
//                   (item) =>
//                     Number(item.monthNumber) === Number(monthNumber) &&
//                     Number(item.year) === Number(year)
//                 )

//                 setBookingForm((prev) => ({
//                   ...prev,
//                   bookingMonthNumber: monthNumber || "",
//                   bookingMonthLabel: selected?.monthLabel || "",
//                   bookingYear: year || "",
//                   bookingDate: "",
//                 }))
//               }}
//               options={meta.schedules.map((item) => ({
//                 label: `${item.monthLabel} ${item.year}`,
//                 value: `${item.monthNumber}-${item.year}`,
//               }))}
//             />

//             <div>
//               <label className="mb-2 block text-sm font-bold text-[#e2ebff]/76">
//                 Date
//               </label>

//               {selectedSchedule ? (
//                 <div className="flex flex-wrap gap-2">
//                   {(selectedSchedule.dates || []).map((d) => {
//                     const value = String(d)
//                     const active = String(bookingForm.bookingDate) === value

//                     return (
//                       <button
//                         key={value}
//                         type="button"
//                         onClick={() =>
//                           setBookingForm((prev) => ({
//                             ...prev,
//                             bookingDate: value,
//                           }))
//                         }
//                         className={`h-12 min-w-12 rounded-[16px] border px-4 text-sm font-black transition ${
//                           active
//                             ? "border-[#9fb3ff] bg-[#9fb3ff] text-[#030305]"
//                             : "border-[#9fb3ff]/14 bg-[#9fb3ff]/8 text-[#e2ebff]/70 hover:bg-[#9fb3ff]/12"
//                         }`}
//                       >
//                         {value}
//                       </button>
//                     )
//                   })}
//                 </div>
//               ) : (
//                 <div className="flex h-12 items-center rounded-[16px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 text-sm font-semibold text-[#cbd8ff]/44">
//                   Select month first
//                 </div>
//               )}
//             </div>

//             <PrimaryButton
//               onClick={handleBookingSubmit}
//               disabled={bookingSubmitting || !isClientLoggedIn}
//             >
//               {bookingSubmitting ? "Saving..." : "Confirm"}
//               <CalendarDays className="h-4 w-4" />
//             </PrimaryButton>
//           </div>

//           {bookingForm.bookingDate && (
//             <div className="relative mt-4 rounded-[16px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 py-3 text-sm font-semibold text-[#dce7ff]/70">
//               Selected: {bookingForm.bookingDate} {bookingForm.bookingMonthLabel}{" "}
//               {bookingForm.bookingYear}
//             </div>
//           )}

//           {bookingMessage && (
//             <div className="relative mt-4 rounded-[16px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 py-3 text-sm font-semibold text-[#e2ebff]/76">
//               {bookingMessage}
//             </div>
//           )}
//         </section>

//         <SectionTitle title="What Our Clients Say" icon={Star} />

//         {loadingMeta ? (
//           <LoadingPanel label="Loading reviews..." />
//         ) : (
//           <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
//             {(meta.reviews || []).slice(0, 6).map((item) => (
//               <ReviewCard key={item._id} item={item} />
//             ))}
//           </section>
//         )}

//         <SectionTitle title="Questions & Answers" icon={CircleHelp} />

//         {loadingMeta ? (
//           <LoadingPanel label="Loading questions..." />
//         ) : (
//           <section className="space-y-3">
//             {(meta.questionAnswers || []).map((item) => (
//               <FaqItem key={item._id} item={item} />
//             ))}
//           </section>
//         )}
//       </div>

//       <style>{`
//         html { scroll-behavior: smooth; }

//         .line-clamp-1{
//           display:-webkit-box;
//           -webkit-line-clamp:1;
//           -webkit-box-orient:vertical;
//           overflow:hidden;
//         }

//         .line-clamp-3{
//           display:-webkit-box;
//           -webkit-line-clamp:3;
//           -webkit-box-orient:vertical;
//           overflow:hidden;
//         }

//         .booking-confetti {
//           top: -20px;
//           animation-name: bookingConfettiFall;
//           animation-timing-function: linear;
//           animation-iteration-count: infinite;
//         }

//         @keyframes bookingConfettiFall {
//           0% {
//             transform: translate3d(0, -30px, 0) rotate(0deg);
//             opacity: 1;
//           }
//           100% {
//             transform: translate3d(20px, 105vh, 0) rotate(720deg);
//             opacity: 0;
//           }
//         }
//       `}</style>
//     </div>
//   )
// }

// const BookingSuccessModal = ({ booking, onClose }) => {
//   return (
//     <div className="fixed inset-0 z-[120] flex items-center justify-center overflow-hidden bg-black/82 px-4 backdrop-blur-lg">
//       <div className="pointer-events-none absolute inset-0 overflow-hidden">
//         {Array.from({ length: 34 }).map((_, index) => (
//           <span
//             key={index}
//             className="booking-confetti absolute h-2.5 w-2.5 rounded-sm"
//             style={{
//               left: `${Math.random() * 100}%`,
//               background:
//                 index % 4 === 0
//                   ? "#9fb3ff"
//                   : index % 4 === 1
//                   ? "#cbd8ff"
//                   : index % 4 === 2
//                   ? "#ffffff"
//                   : "#6f8bff",
//               animationDelay: `${Math.random() * 0.9}s`,
//               animationDuration: `${2.2 + Math.random() * 1.6}s`,
//             }}
//           />
//         ))}
//       </div>

//       <div className="relative w-full max-w-[520px] overflow-hidden rounded-[28px] border border-[#9fb3ff]/14 bg-[#07080d] p-6 text-center shadow-[0_34px_110px_rgba(0,0,0,0.78),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:p-8">
//         <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(159,179,255,0.18),transparent_44%),linear-gradient(145deg,rgba(255,255,255,0.04),transparent_48%)]" />

//         <button
//           type="button"
//           onClick={onClose}
//           className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 text-[#e2ebff]/72 transition hover:bg-[#9fb3ff]/12 hover:text-[#eef3ff]"
//         >
//           <X className="h-4 w-4" />
//         </button>

//         <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#9fb3ff] text-3xl text-[#030305] shadow-[0_18px_60px_rgba(159,179,255,0.22)]">
//           🎉
//         </div>

//         <h2 className="relative mt-5 text-3xl font-black tracking-[-0.055em] text-[#eef3ff]/90 sm:text-4xl">
//           Booking Successful
//         </h2>

//         <p className="relative mt-3 text-sm leading-7 text-[#dce7ff]/66 sm:text-base">
//           Your slot booking is confirmed successfully.
//         </p>

//         <div className="relative mt-5 rounded-[20px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 p-4">
//           <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#cbd8ff]/46">
//             Confirmed Slot
//           </div>

//           <div className="mt-2 text-2xl font-black text-[#eef3ff]/90">
//             {booking.day} {booking.month} {booking.year}
//           </div>
//         </div>

//         <p className="relative mt-5 text-sm leading-7 text-[#dce7ff]/64">
//           Our team will contact you via email. Please check your email inbox.
//         </p>

//         {booking.email && (
//           <div className="relative mt-3 rounded-full border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 py-2 text-sm font-semibold text-[#e2ebff]/72">
//             {booking.email}
//           </div>
//         )}

//         <button
//           type="button"
//           onClick={onClose}
//           className="relative mt-6 inline-flex h-12 items-center justify-center rounded-full bg-[#9fb3ff] px-7 text-sm font-black text-[#030305] shadow-[0_16px_42px_rgba(159,179,255,0.18)] transition hover:scale-[1.02] hover:bg-[#cbd8ff]"
//         >
//           Done
//         </button>
//       </div>
//     </div>
//   )
// }

// const StepTimeline = ({ step }) => {
//   return (
//     <div className="overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
//       <div className="flex min-w-max items-center gap-2 rounded-[18px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/6 p-1.5">
//         {STEP_TITLES.map((label, index) => {
//           const active = index === step
//           const done = index < step

//           return (
//             <div
//               key={label}
//               className={`flex items-center gap-2 rounded-[14px] px-3 py-2 text-xs font-bold transition ${
//                 active
//                   ? "bg-[#9fb3ff] text-[#030305] shadow-[0_12px_28px_rgba(159,179,255,0.18)]"
//                   : done
//                   ? "bg-[#9fb3ff]/12 text-[#e2ebff]/82"
//                   : "text-[#cbd8ff]/44"
//               }`}
//             >
//               <span>{index + 1}</span>
//               <span>{label}</span>
//             </div>
//           )
//         })}
//       </div>
//     </div>
//   )
// }

// const InputField = ({ label, value, onChange, placeholder }) => (
//   <div>
//     <label className="mb-2 block text-sm font-bold text-[#e2ebff]/76">{label}</label>
//     <input
//       value={value}
//       onChange={onChange}
//       placeholder={placeholder}
//       className="h-12 w-full rounded-[16px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 text-sm text-[#e2ebff]/84 outline-none transition placeholder:text-[#cbd8ff]/38 focus:border-[#9fb3ff]/58 focus:bg-[#9fb3ff]/11 focus:shadow-[0_0_0_4px_rgba(159,179,255,0.08)]"
//     />
//   </div>
// )

// const SelectField = ({ label, value, onChange, options }) => (
//   <div>
//     <label className="mb-2 block text-sm font-bold text-[#e2ebff]/76">{label}</label>
//     <select
//       value={value}
//       onChange={onChange}
//       className="h-12 w-full rounded-[16px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 text-sm text-[#e2ebff]/84 outline-none transition focus:border-[#9fb3ff]/58 focus:bg-[#9fb3ff]/11 focus:shadow-[0_0_0_4px_rgba(159,179,255,0.08)]"
//     >
//       <option value="" className="bg-[#07080d] text-[#e2ebff]">
//         Select
//       </option>
//       {options.map((item) =>
//         typeof item === "string" ? (
//           <option key={item} value={item} className="bg-[#07080d] text-[#e2ebff]">
//             {item}
//           </option>
//         ) : (
//           <option
//             key={item.value}
//             value={item.value}
//             className="bg-[#07080d] text-[#e2ebff]"
//           >
//             {item.label}
//           </option>
//         )
//       )}
//     </select>
//   </div>
// )

// const ChoiceGrid = ({ label, options, selected, onToggle }) => (
//   <div>
//     <label className="mb-3 block text-sm font-bold text-[#e2ebff]/76">{label}</label>
//     <div className="flex flex-wrap gap-2.5">
//       {options.map((item) => {
//         const value = typeof item === "string" ? item : item.value
//         const text = typeof item === "string" ? item : item.label
//         const isActive = selected.includes(value)

//         return (
//           <button
//             key={value}
//             type="button"
//             onClick={() => onToggle(value)}
//             className={`rounded-full border px-4 py-2.5 text-sm font-bold transition ${
//               isActive
//                 ? "border-[#9fb3ff] bg-[#9fb3ff] text-[#030305]"
//                 : "border-[#9fb3ff]/14 bg-[#9fb3ff]/8 text-[#e2ebff]/70 hover:bg-[#9fb3ff]/12"
//             }`}
//           >
//             {text}
//           </button>
//         )
//       })}
//     </div>
//   </div>
// )

// const PrimaryButton = ({ children, onClick, disabled = false }) => (
//   <button
//     type="button"
//     onClick={onClick}
//     disabled={disabled}
//     className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#9fb3ff] px-6 text-sm font-black text-[#030305] shadow-[0_16px_42px_rgba(159,179,255,0.18)] transition hover:scale-[1.01] hover:bg-[#cbd8ff] disabled:cursor-not-allowed disabled:opacity-50"
//   >
//     {children}
//   </button>
// )

// const SecondaryButton = ({ children, onClick }) => (
//   <button
//     type="button"
//     onClick={onClick}
//     className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-6 text-sm font-bold text-[#e2ebff]/78 transition hover:bg-[#9fb3ff]/12"
//   >
//     {children}
//   </button>
// )

// const SectionTitle = ({ title, icon: Icon }) => (
//   <section className="mt-10 mb-4 flex items-center gap-3 sm:mt-12">
//     <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#9fb3ff]/14 bg-[#9fb3ff]/8">
//       <Icon className="h-5 w-5 text-[#9fb3ff]" />
//     </div>
//     <h2 className="text-2xl font-black tracking-[-0.045em] text-[#eef3ff]/90 sm:text-4xl">
//       {title}
//     </h2>
//   </section>
// )

// const ReviewCard = ({ item }) => (
//   <div className="rounded-[20px] border border-[#9fb3ff]/14 bg-[#07080d]/86 p-4 shadow-[0_20px_72px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl">
//     <div className="flex items-start gap-3">
//       <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#9fb3ff]/8">
//         <Star className="h-4 w-4 text-[#9fb3ff]" />
//       </div>
//       <div className="min-w-0">
//         <h3 className="line-clamp-1 text-base font-black text-[#eef3ff]/88">
//           {item.name}
//         </h3>
//         <p className="mt-1 text-sm text-[#cbd8ff]/46">{item.designation}</p>
//       </div>
//     </div>
//     <p className="mt-3 line-clamp-3 text-sm leading-7 text-[#dce7ff]/64">
//       {item.reviewText}
//     </p>
//   </div>
// )

// const FaqItem = ({ item }) => (
//   <details className="group rounded-[20px] border border-[#9fb3ff]/14 bg-[#07080d]/86 p-4 shadow-[0_18px_64px_rgba(0,0,0,0.58),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl">
//     <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
//       <div className="flex min-w-0 items-center gap-3">
//         <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#9fb3ff]/8">
//           <CircleHelp className="h-5 w-5 text-[#9fb3ff]" />
//         </div>
//         <span className="text-left text-base font-black text-[#eef3ff]/88">
//           {item.question}
//         </span>
//       </div>
//       <ChevronRight className="h-5 w-5 shrink-0 text-[#cbd8ff]/56 transition group-open:rotate-90" />
//     </summary>
//     <p className="mt-3 pl-0 text-sm leading-7 text-[#dce7ff]/64 sm:pl-13">
//       {item.answer}
//     </p>
//   </details>
// )

// const LoadingPanel = ({ label }) => (
//   <div className="rounded-[20px] border border-[#9fb3ff]/14 bg-[#07080d]/86 p-6 text-center text-[#cbd8ff]/52 shadow-[0_18px_64px_rgba(0,0,0,0.58)] backdrop-blur-2xl">
//     {label}
//   </div>
// )

// const PageBackground = () => (
//   <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
//     <div className="absolute inset-0 bg-[#030305]" />
//     <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(159,179,255,0.16),transparent_34%),radial-gradient(circle_at_90%_20%,rgba(120,145,220,0.11),transparent_30%),radial-gradient(circle_at_0%_55%,rgba(95,120,190,0.10),transparent_34%)]" />
//     <div className="absolute inset-y-0 left-0 w-[58%] skew-x-[-12deg] bg-gradient-to-r from-transparent via-[#9fb3ff]/8 to-transparent blur-2xl" />
//     <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.16)_1px,transparent_0)] [background-size:28px_28px]" />
//     <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#10131c]/70 to-transparent" />
//   </div>
// )

// export default InquiryPage







// import React, { useEffect, useMemo, useState } from "react"
// import {
//   ChevronRight,
//   ChevronLeft,
//   MessageCircle,
//   CircleHelp,
//   Star,
//   CalendarDays,
//   Sparkles,
//   CheckCircle2,
//   X,
//   Send,
//   CalendarCheck2,
//   MessagesSquare,
// } from "lucide-react"
// import api from "../api/api"
// import { useAuth } from "../context/AuthContext"

// const WHATSAPP_NUMBER = "6282779520"

// const ACTION_TYPES = {
//   BOOK_SLOT: "book_slot",
//   WHATSAPP: "whatsapp",
//   SUBMIT: "submit",
// }

// const ACTION_OPTIONS = [
//   {
//     id: ACTION_TYPES.BOOK_SLOT,
//     title: "Book Slot",
//     description:
//       "Choose your preferred month and date after completing the enquiry details.",
//     icon: CalendarCheck2,
//     cta: "Select Booking",
//   },
//   {
//     id: ACTION_TYPES.WHATSAPP,
//     title: "Chat with us on WhatsApp",
//     description:
//       "Save your enquiry details and continue the conversation instantly on WhatsApp.",
//     icon: MessagesSquare,
//     cta: "Select WhatsApp",
//   },
//   {
//     id: ACTION_TYPES.SUBMIT,
//     title: "Submit Your Enquiry",
//     description:
//       "Send your requirement to our team and we will contact you shortly.",
//     icon: Send,
//     cta: "Select Enquiry",
//   },
// ]

// const STEP_TITLES = [
//   "Brand Info",
//   "Audience",
//   "Goals",
//   "Stage",
//   "Budget",
//   "Preferences",
// ]

// const BUSINESS_TYPES = [
//   "Travel Agency",
//   "Cafe / Restaurant",
//   "Fashion Brand",
//   "Education Brand",
//   "Healthcare Brand",
//   "Real Estate",
//   "Tech / Startup",
//   "Lifestyle Brand",
// ]

// const AUDIENCE_TYPES = [
//   "B2C (Consumer Focused)",
//   "B2B (Business Focused)",
//   "Mixed Audience",
// ]

// const AUDIENCE_GROUPS = [
//   "Youth",
//   "Families",
//   "Couples",
//   "Professionals",
//   "Students",
//   "Premium Buyers",
//   "Tourists",
//   "Business Owners",
// ]

// const GOALS = [
//   "Brand Awareness",
//   "Lead Generation",
//   "Sales Promotion",
//   "Audience Engagement",
//   "Product Launch Visibility",
//   "Premium Positioning",
// ]

// const BRAND_STAGES = [
//   "New Brand",
//   "Growing Brand",
//   "Established Brand",
//   "Premium / Mature Brand",
// ]

// const BUDGET_RANGES = [
//   "Below ₹50,000",
//   "₹50,000 - ₹1,00,000",
//   "₹1,00,000 - ₹2,50,000",
//   "₹2,50,000 - ₹5,00,000",
//   "Above ₹5,00,000",
// ]

// const PREFERRED_ACTIVITIES = ["Events", "Workshops", "Competitions"]

// const PREFERRED_DESTINATIONS = [
//   "Kochi",
//   "Thrissur",
//   "Bengaluru",
//   "Chennai",
//   "Coimbatore",
//   "Kozhikode",
//   "Ernakulam",
// ]

// const InquiryPage = () => {
//   const { name, email, phone } = useAuth()

//   const [step, setStep] = useState(0)
//   const [loadingMeta, setLoadingMeta] = useState(true)
//   const [submitting, setSubmitting] = useState(false)
//   const [message, setMessage] = useState("")

//   const [selectedAction, setSelectedAction] = useState(ACTION_TYPES.SUBMIT)
//   const [showSlotPicker, setShowSlotPicker] = useState(false)
//   const [successModal, setSuccessModal] = useState(null)

//   const [meta, setMeta] = useState({
//     reviews: [],
//     questionAnswers: [],
//     schedules: [],
//   })

//   const [form, setForm] = useState({
//     contactName: name || "",
//     contactEmail: email || "",
//     contactPhone: phone || "",
//     brandName: "",
//     businessType: "",
//     targetAudienceType: "",
//     audienceGroups: [],
//     goals: [],
//     brandStage: "",
//     budgetRange: "",
//     preferredActivities: [],
//     preferredDestinations: [],
//   })

//   const [bookingForm, setBookingForm] = useState({
//     bookingMonthNumber: "",
//     bookingMonthLabel: "",
//     bookingYear: "",
//     bookingDate: "",
//   })

//   useEffect(() => {
//     const fetchMeta = async () => {
//       try {
//         setLoadingMeta(true)
//         const res = await api.get("/public/inquiry-meta")

//         if (res.data.success) {
//           setMeta(
//             res.data.data || {
//               reviews: [],
//               questionAnswers: [],
//               schedules: [],
//             }
//           )
//         }
//       } catch (error) {
//         console.log(error)
//       } finally {
//         setLoadingMeta(false)
//       }
//     }

//     fetchMeta()
//   }, [])

//   useEffect(() => {
//     setForm((prev) => ({
//       ...prev,
//       contactName: prev.contactName || name || "",
//       contactEmail: prev.contactEmail || email || "",
//       contactPhone: prev.contactPhone || phone || "",
//     }))
//   }, [name, email, phone])

//   const selectedSchedule = useMemo(() => {
//     return (
//       meta.schedules.find(
//         (item) =>
//           Number(item.monthNumber) === Number(bookingForm.bookingMonthNumber) &&
//           Number(item.year) === Number(bookingForm.bookingYear)
//       ) || null
//     )
//   }, [meta.schedules, bookingForm.bookingMonthNumber, bookingForm.bookingYear])

//   const completionPercent = useMemo(() => {
//     return Math.round(((step + 1) / STEP_TITLES.length) * 100)
//   }, [step])

//   const selectedActionData = useMemo(() => {
//     return (
//       ACTION_OPTIONS.find((item) => item.id === selectedAction) ||
//       ACTION_OPTIONS[2]
//     )
//   }, [selectedAction])

//   const handleInput = (key, value) => {
//     setForm((prev) => ({
//       ...prev,
//       [key]: value,
//     }))
//   }

//   const handleMultiToggle = (key, value) => {
//     setForm((prev) => {
//       const exists = prev[key].includes(value)

//       return {
//         ...prev,
//         [key]: exists
//           ? prev[key].filter((item) => item !== value)
//           : [...prev[key], value],
//       }
//     })
//   }

//   const validateStep = () => {
//     if (step === 0) {
//       if (!form.contactName.trim()) return "Contact name is required"
//       if (!form.contactEmail.trim()) return "Contact email is required"
//       if (!form.contactPhone.trim()) return "Contact phone is required"
//       if (!form.brandName.trim()) return "Brand name is required"
//       if (!form.businessType) return "Business type is required"
//       if (!form.targetAudienceType) return "Target audience type is required"
//     }

//     if (step === 1) {
//       if (!form.audienceGroups.length) return "Select at least one audience group"
//     }

//     if (step === 2) {
//       if (!form.goals.length) return "Select at least one goal"
//     }

//     if (step === 3) {
//       if (!form.brandStage) return "Select your brand stage"
//     }

//     if (step === 4) {
//       if (!form.budgetRange) return "Select budget range"
//     }

//     if (step === 5) {
//       if (!form.preferredActivities.length) {
//         return "Select at least one preferred activity"
//       }
//     }

//     return ""
//   }

//   const handleNext = () => {
//     const error = validateStep()

//     if (error) {
//       setMessage(error)
//       return
//     }

//     setMessage("")

//     if (step < 5) {
//       setStep((prev) => prev + 1)
//     }
//   }

//   const handlePrev = () => {
//     setMessage("")

//     if (step > 0) {
//       setStep((prev) => prev - 1)
//     }
//   }

//   const handleActionSelect = (actionId) => {
//     setSelectedAction(actionId)
//     setShowSlotPicker(false)
//     setMessage("")

//     window.scrollTo({
//       top: 0,
//       left: 0,
//       behavior: "smooth",
//     })
//   }

//   const buildWhatsappMessage = (payload) => {
//     return `Hello, I would like to make an inquiry.

// Contact Name: ${payload.contactName}
// Contact Email: ${payload.contactEmail}
// Contact Phone: ${payload.contactPhone}

// Brand Name: ${payload.brandName}
// Business Type: ${payload.businessType}
// Target Audience Type: ${payload.targetAudienceType}
// Audience Groups: ${payload.audienceGroups.join(", ")}
// Goals: ${payload.goals.join(", ")}
// Brand Stage: ${payload.brandStage}
// Budget Range: ${payload.budgetRange}
// Preferred Activities: ${payload.preferredActivities.join(", ")}
// Preferred Destinations: ${payload.preferredDestinations.join(", ")}
// `
//   }

//   const handleFinalSubmit = async () => {
//     const error = validateStep()

//     if (error) {
//       setMessage(error)
//       return
//     }

//     if (selectedAction === ACTION_TYPES.BOOK_SLOT && !showSlotPicker) {
//       setShowSlotPicker(true)
//       setMessage("Select your preferred month and date to book your slot.")
//       return
//     }

//     if (selectedAction === ACTION_TYPES.BOOK_SLOT) {
//       if (
//         !bookingForm.bookingMonthNumber ||
//         !bookingForm.bookingMonthLabel ||
//         !bookingForm.bookingYear ||
//         !bookingForm.bookingDate
//       ) {
//         setMessage("Please select month and date")
//         return
//       }
//     }

//     try {
//       setSubmitting(true)
//       setMessage("")

//       const payload = {
//         ...form,
//         whatsappNumber: WHATSAPP_NUMBER,
//         bookingMonthNumber: bookingForm.bookingMonthNumber
//           ? Number(bookingForm.bookingMonthNumber)
//           : null,
//         bookingMonthLabel: bookingForm.bookingMonthLabel,
//         bookingYear: bookingForm.bookingYear
//           ? Number(bookingForm.bookingYear)
//           : null,
//         bookingDate: bookingForm.bookingDate
//           ? Number(bookingForm.bookingDate)
//           : null,
//       }

//       let endpoint = "/public/inquiry/submit"

//       if (selectedAction === ACTION_TYPES.WHATSAPP) {
//         endpoint = "/public/inquiry/whatsapp"
//       }

//       if (selectedAction === ACTION_TYPES.BOOK_SLOT) {
//         endpoint = "/public/inquiry/book-slot"
//       }

//       const res = await api.post(endpoint, payload)

//       if (res.data.success) {
//         if (selectedAction === ACTION_TYPES.WHATSAPP) {
//           const whatsappText = buildWhatsappMessage(payload)
//           const encodedText = encodeURIComponent(whatsappText)

//           window.open(
//             `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`,
//             "_blank"
//           )

//           setSuccessModal({
//             type: "whatsapp",
//             title: "WhatsApp Enquiry Saved",
//             description:
//               "Your details are saved successfully. WhatsApp chat has been opened.",
//           })
//         }

//         if (selectedAction === ACTION_TYPES.SUBMIT) {
//           setSuccessModal({
//             type: "submit",
//             title: "Enquiry Submitted",
//             description:
//               "Your enquiry has been submitted successfully. Our team will contact you shortly.",
//           })
//         }

//         if (selectedAction === ACTION_TYPES.BOOK_SLOT) {
//           setSuccessModal({
//             type: "booking",
//             title: "Slot Booking Submitted",
//             description:
//               "Your slot booking enquiry has been submitted successfully. Our team will confirm the slot soon.",
//             slot: {
//               day: bookingForm.bookingDate,
//               month: bookingForm.bookingMonthLabel,
//               year: bookingForm.bookingYear,
//             },
//           })

//           setBookingForm({
//             bookingMonthNumber: "",
//             bookingMonthLabel: "",
//             bookingYear: "",
//             bookingDate: "",
//           })

//           setShowSlotPicker(false)
//         }
//       }
//     } catch (error) {
//       setMessage(error.response?.data?.message || "Failed to submit")
//     } finally {
//       setSubmitting(false)
//     }
//   }

//   return (
//     <div className="min-h-screen overflow-x-hidden bg-[#030305] text-[#dce7ff] selection:bg-[#9fb3ff]/25 selection:text-white">
//       <PageBackground />

//       {successModal && (
//         <ActionSuccessModal
//           data={successModal}
//           onClose={() => setSuccessModal(null)}
//         />
//       )}

//       <div className="relative z-10 mx-auto w-full max-w-[1540px] px-3 pb-12 pt-5 sm:px-5 lg:px-8">
//         <section className="relative overflow-hidden rounded-[22px] border border-[#9fb3ff]/14 bg-[#07080d]/88 p-4 shadow-[0_24px_90px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:p-5 lg:p-6">
//           <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-18%,rgba(159,179,255,0.18),transparent_44%),linear-gradient(145deg,rgba(255,255,255,0.04),transparent_48%)]" />
//           <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9fb3ff]/48 to-transparent" />

//           <div className="relative mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
//             <div>
//               <div className="inline-flex items-center gap-2 rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#cbd8ff] backdrop-blur-2xl">
//                 <Sparkles className="h-3.5 w-3.5 text-[#9fb3ff]" />
//                 Enquiry
//               </div>

//               <h1 className="mt-3 text-3xl font-black leading-tight tracking-[-0.055em] text-[#eef3ff]/90 sm:text-4xl lg:text-5xl">
//                 Quick Enquiry
//               </h1>

//               <p className="mt-2 max-w-2xl text-sm leading-7 text-[#dce7ff]/58">
//                 Fill the details once. Then continue with{" "}
//                 <span className="font-bold text-[#cbd8ff]">
//                   {selectedActionData.title}
//                 </span>
//                 .
//               </p>
//             </div>

//             <div className="min-w-[170px] rounded-[18px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
//               <div className="flex items-center justify-between gap-3">
//                 <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#cbd8ff]/46">
//                   Progress
//                 </span>
//                 <span className="text-sm font-black text-[#eef3ff]/88">
//                   {completionPercent}%
//                 </span>
//               </div>

//               <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-black/45">
//                 <div
//                   className="h-full rounded-full bg-[#9fb3ff] transition-all duration-300"
//                   style={{ width: `${completionPercent}%` }}
//                 />
//               </div>
//             </div>
//           </div>

//           <div className="relative overflow-hidden rounded-[20px] border border-[#9fb3ff]/14 bg-[#030305]/48 p-4 shadow-[0_20px_72px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-5">
//             <StepTimeline step={step} />

//             <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
//               <div>
//                 <h2 className="text-2xl font-black tracking-[-0.045em] text-[#eef3ff]/90 sm:text-3xl">
//                   {step === 0 && "Brand Info"}
//                   {step === 1 && "Target Audience"}
//                   {step === 2 && "Marketing Goals"}
//                   {step === 3 && "Brand Stage"}
//                   {step === 4 && "Budget Planning"}
//                   {step === 5 && "Preferences"}
//                 </h2>

//                 <p className="text-sm text-[#cbd8ff]/50">
//                   Fill this step and continue.
//                 </p>
//               </div>

//               <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#cbd8ff]/40">
//                 Step {step + 1} / 6
//               </div>
//             </div>

//             <div className="mt-5 space-y-4">
//               {step === 0 && (
//                 <>
//                   <div className="grid gap-3 md:grid-cols-3">
//                     <InputField
//                       label="Contact Name"
//                       value={form.contactName}
//                       onChange={(e) =>
//                         handleInput("contactName", e.target.value)
//                       }
//                       placeholder="Enter contact name"
//                     />

//                     <InputField
//                       label="Contact Email"
//                       value={form.contactEmail}
//                       onChange={(e) =>
//                         handleInput("contactEmail", e.target.value)
//                       }
//                       placeholder="Enter contact email"
//                     />

//                     <InputField
//                       label="Contact Phone"
//                       value={form.contactPhone}
//                       onChange={(e) =>
//                         handleInput("contactPhone", e.target.value)
//                       }
//                       placeholder="Enter contact phone"
//                     />
//                   </div>

//                   <InputField
//                     label="Brand Name"
//                     value={form.brandName}
//                     onChange={(e) => handleInput("brandName", e.target.value)}
//                     placeholder="Enter brand name"
//                   />

//                   <div className="grid gap-3 md:grid-cols-2">
//                     <SelectField
//                       label="Business Type"
//                       value={form.businessType}
//                       onChange={(e) =>
//                         handleInput("businessType", e.target.value)
//                       }
//                       options={BUSINESS_TYPES}
//                     />

//                     <SelectField
//                       label="Audience Type"
//                       value={form.targetAudienceType}
//                       onChange={(e) =>
//                         handleInput("targetAudienceType", e.target.value)
//                       }
//                       options={AUDIENCE_TYPES}
//                     />
//                   </div>
//                 </>
//               )}

//               {step === 1 && (
//                 <ChoiceGrid
//                   label="Audience Groups"
//                   options={AUDIENCE_GROUPS}
//                   selected={form.audienceGroups}
//                   onToggle={(value) => handleMultiToggle("audienceGroups", value)}
//                 />
//               )}

//               {step === 2 && (
//                 <ChoiceGrid
//                   label="Goals"
//                   options={GOALS}
//                   selected={form.goals}
//                   onToggle={(value) => handleMultiToggle("goals", value)}
//                 />
//               )}

//               {step === 3 && (
//                 <ChoiceGrid
//                   label="Brand Stage"
//                   options={BRAND_STAGES}
//                   selected={form.brandStage ? [form.brandStage] : []}
//                   onToggle={(value) => handleInput("brandStage", value)}
//                 />
//               )}

//               {step === 4 && (
//                 <ChoiceGrid
//                   label="Budget Range"
//                   options={BUDGET_RANGES}
//                   selected={form.budgetRange ? [form.budgetRange] : []}
//                   onToggle={(value) => handleInput("budgetRange", value)}
//                 />
//               )}

//               {step === 5 && (
//                 <>
//                   <ChoiceGrid
//                     label="Preferred Activities"
//                     options={PREFERRED_ACTIVITIES}
//                     selected={form.preferredActivities}
//                     onToggle={(value) =>
//                       handleMultiToggle("preferredActivities", value)
//                     }
//                   />

//                   <ChoiceGrid
//                     label="Preferred Destinations"
//                     options={PREFERRED_DESTINATIONS}
//                     selected={form.preferredDestinations}
//                     onToggle={(value) =>
//                       handleMultiToggle("preferredDestinations", value)
//                     }
//                   />
//                 </>
//               )}
//             </div>

//             {step === 5 &&
//               selectedAction === ACTION_TYPES.BOOK_SLOT &&
//               showSlotPicker && (
//                 <div className="mt-5 rounded-[20px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/6 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
//                   <div className="mb-4">
//                     <div className="inline-flex items-center gap-2 rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#cbd8ff]/72">
//                       <CalendarDays className="h-3.5 w-3.5 text-[#9fb3ff]" />
//                       Slot Selection
//                     </div>

//                     <h3 className="mt-3 text-2xl font-black tracking-[-0.045em] text-[#eef3ff]/90">
//                       Select your preferred slot
//                     </h3>
//                   </div>

//                   <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
//                     <SelectField
//                       label="Month"
//                       value={
//                         bookingForm.bookingMonthNumber &&
//                         bookingForm.bookingYear
//                           ? `${bookingForm.bookingMonthNumber}-${bookingForm.bookingYear}`
//                           : ""
//                       }
//                       onChange={(e) => {
//                         const value = e.target.value
//                         const [monthNumber, year] = value.split("-")
//                         const selected = meta.schedules.find(
//                           (item) =>
//                             Number(item.monthNumber) === Number(monthNumber) &&
//                             Number(item.year) === Number(year)
//                         )

//                         setBookingForm((prev) => ({
//                           ...prev,
//                           bookingMonthNumber: monthNumber || "",
//                           bookingMonthLabel: selected?.monthLabel || "",
//                           bookingYear: year || "",
//                           bookingDate: "",
//                         }))
//                       }}
//                       options={meta.schedules.map((item) => ({
//                         label: `${item.monthLabel} ${item.year}`,
//                         value: `${item.monthNumber}-${item.year}`,
//                       }))}
//                     />

//                     <div>
//                       <label className="mb-2 block text-sm font-bold text-[#e2ebff]/76">
//                         Date
//                       </label>

//                       {selectedSchedule ? (
//                         <div className="flex flex-wrap gap-2">
//                           {(selectedSchedule.dates || []).map((d) => {
//                             const value = String(d)
//                             const active =
//                               String(bookingForm.bookingDate) === value

//                             return (
//                               <button
//                                 key={value}
//                                 type="button"
//                                 onClick={() =>
//                                   setBookingForm((prev) => ({
//                                     ...prev,
//                                     bookingDate: value,
//                                   }))
//                                 }
//                                 className={`h-12 min-w-12 rounded-[16px] border px-4 text-sm font-black transition ${
//                                   active
//                                     ? "border-[#9fb3ff] bg-[#9fb3ff] text-[#030305]"
//                                     : "border-[#9fb3ff]/14 bg-[#9fb3ff]/8 text-[#e2ebff]/70 hover:bg-[#9fb3ff]/12"
//                                 }`}
//                               >
//                                 {value}
//                               </button>
//                             )
//                           })}
//                         </div>
//                       ) : (
//                         <div className="flex h-12 items-center rounded-[16px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 text-sm font-semibold text-[#cbd8ff]/44">
//                           Select month first
//                         </div>
//                       )}
//                     </div>
//                   </div>

//                   {bookingForm.bookingDate && (
//                     <div className="mt-4 rounded-[16px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 py-3 text-sm font-semibold text-[#dce7ff]/70">
//                       Selected: {bookingForm.bookingDate}{" "}
//                       {bookingForm.bookingMonthLabel} {bookingForm.bookingYear}
//                     </div>
//                   )}
//                 </div>
//               )}

//             {message && (
//               <div className="mt-4 rounded-[16px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 py-3 text-sm font-semibold text-[#e2ebff]/76">
//                 {message}
//               </div>
//             )}

//             <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-end">
//               {step > 0 && (
//                 <SecondaryButton onClick={handlePrev}>
//                   <ChevronLeft className="h-4 w-4" />
//                   Previous
//                 </SecondaryButton>
//               )}

//               {step < 5 ? (
//                 <PrimaryButton onClick={handleNext}>
//                   Next
//                   <ChevronRight className="h-4 w-4" />
//                 </PrimaryButton>
//               ) : (
//                 <PrimaryButton onClick={handleFinalSubmit} disabled={submitting}>
//                   {submitting
//                     ? "Submitting..."
//                     : selectedAction === ACTION_TYPES.WHATSAPP
//                     ? "Save & Open WhatsApp"
//                     : selectedAction === ACTION_TYPES.BOOK_SLOT
//                     ? showSlotPicker
//                       ? "Confirm Slot Booking"
//                       : "Continue to Slot Selection"
//                     : "Submit Your Enquiry"}

//                   {selectedAction === ACTION_TYPES.WHATSAPP ? (
//                     <MessageCircle className="h-4 w-4" />
//                   ) : selectedAction === ACTION_TYPES.BOOK_SLOT ? (
//                     <CalendarDays className="h-4 w-4" />
//                   ) : (
//                     <Send className="h-4 w-4" />
//                   )}
//                 </PrimaryButton>
//               )}
//             </div>
//           </div>
//         </section>

//         <section className="relative mt-6 overflow-hidden rounded-[22px] border border-[#9fb3ff]/14 bg-[#07080d]/88 p-4 shadow-[0_22px_82px_rgba(0,0,0,0.66),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:p-5 lg:p-6">
//           <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-18%,rgba(159,179,255,0.16),transparent_44%)]" />
//           <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9fb3ff]/42 to-transparent" />

//           <div className="relative mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
//             <div>
//               <div className="inline-flex items-center gap-2 rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#cbd8ff]/72">
//                 <CalendarDays className="h-3.5 w-3.5 text-[#9fb3ff]" />
//                 Choose Action
//               </div>

//               <h2 className="mt-3 text-2xl font-black tracking-[-0.045em] text-[#eef3ff]/90 sm:text-4xl">
//                 What would you like to do?
//               </h2>

//               <p className="mt-2 max-w-2xl text-sm leading-7 text-[#dce7ff]/58">
//                 Select one option. We will take you to the enquiry form first,
//                 then continue with your selected action.
//               </p>
//             </div>

//             <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 py-2 text-sm font-bold text-[#e2ebff]/74">
//               <CheckCircle2 className="h-4 w-4 text-[#9fb3ff]" />
//               {selectedActionData.title}
//             </div>
//           </div>

//           <div className="relative grid gap-4 md:grid-cols-3">
//             {ACTION_OPTIONS.map((item) => {
//               const Icon = item.icon
//               const active = selectedAction === item.id

//               return (
//                 <button
//                   key={item.id}
//                   type="button"
//                   onClick={() => handleActionSelect(item.id)}
//                   className={`group relative overflow-hidden rounded-[20px] border p-4 text-left shadow-[0_20px_72px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl transition hover:-translate-y-1 hover:scale-[1.01] ${
//                     active
//                       ? "border-[#9fb3ff]/58 bg-[#9fb3ff]/12"
//                       : "border-[#9fb3ff]/14 bg-[#030305]/48 hover:bg-[#9fb3ff]/8"
//                   }`}
//                 >
//                   <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(159,179,255,0.16),transparent_42%)] opacity-90" />

//                   <div
//                     className={`relative flex h-12 w-12 items-center justify-center rounded-[16px] border shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] ${
//                       active
//                         ? "border-[#9fb3ff] bg-[#9fb3ff] text-[#030305]"
//                         : "border-[#9fb3ff]/16 bg-[#9fb3ff]/8 text-[#9fb3ff]"
//                     }`}
//                   >
//                     <Icon className="h-5 w-5" />
//                   </div>

//                   <h3 className="relative mt-4 text-xl font-black tracking-[-0.045em] text-[#eef3ff]/90">
//                     {item.title}
//                   </h3>

//                   <p className="relative mt-2 text-sm leading-6 text-[#dce7ff]/58">
//                     {item.description}
//                   </p>

//                   <div
//                     className={`relative mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-black uppercase tracking-[0.12em] transition ${
//                       active
//                         ? "bg-[#9fb3ff] text-[#030305]"
//                         : "bg-[#9fb3ff]/8 text-[#cbd8ff]/72 group-hover:bg-[#9fb3ff]/12"
//                     }`}
//                   >
//                     {active ? "Selected" : item.cta}
//                     <ChevronRight className="h-4 w-4" />
//                   </div>
//                 </button>
//               )
//             })}
//           </div>
//         </section>

//         <SectionTitle title="What Our Clients Say" icon={Star} />

//         {loadingMeta ? (
//           <LoadingPanel label="Loading reviews..." />
//         ) : (
//           <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
//             {(meta.reviews || []).slice(0, 6).map((item) => (
//               <ReviewCard key={item._id} item={item} />
//             ))}
//           </section>
//         )}

//         <SectionTitle title="Questions & Answers" icon={CircleHelp} />

//         {loadingMeta ? (
//           <LoadingPanel label="Loading questions..." />
//         ) : (
//           <section className="space-y-3">
//             {(meta.questionAnswers || []).map((item) => (
//               <FaqItem key={item._id} item={item} />
//             ))}
//           </section>
//         )}
//       </div>

//       <style>{`
//         html { scroll-behavior: smooth; }

//         .line-clamp-1{
//           display:-webkit-box;
//           -webkit-line-clamp:1;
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

// const ActionSuccessModal = ({ data, onClose }) => {
//   const icon =
//     data.type === "whatsapp" ? "💬" : data.type === "booking" ? "🎉" : "✅"

//   return (
//     <div className="fixed inset-0 z-[120] flex items-center justify-center overflow-hidden bg-black/82 px-4 backdrop-blur-lg">
//       <div className="relative w-full max-w-[540px] overflow-hidden rounded-[28px] border border-[#9fb3ff]/14 bg-[#07080d] p-6 text-center shadow-[0_34px_110px_rgba(0,0,0,0.78),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:p-8">
//         <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(159,179,255,0.18),transparent_44%),linear-gradient(145deg,rgba(255,255,255,0.04),transparent_48%)]" />

//         <button
//           type="button"
//           onClick={onClose}
//           className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 text-[#e2ebff]/72 transition hover:bg-[#9fb3ff]/12 hover:text-[#eef3ff]"
//         >
//           <X className="h-4 w-4" />
//         </button>

//         <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#9fb3ff] text-3xl text-[#030305] shadow-[0_18px_60px_rgba(159,179,255,0.22)]">
//           {icon}
//         </div>

//         <h2 className="relative mt-5 text-3xl font-black tracking-[-0.055em] text-[#eef3ff]/90 sm:text-4xl">
//           {data.title}
//         </h2>

//         <p className="relative mt-3 text-sm leading-7 text-[#dce7ff]/66 sm:text-base">
//           {data.description}
//         </p>

//         {data.slot && (
//           <div className="relative mt-5 rounded-[20px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 p-4">
//             <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#cbd8ff]/46">
//               Selected Slot
//             </div>

//             <div className="mt-2 text-2xl font-black text-[#eef3ff]/90">
//               {data.slot.day} {data.slot.month} {data.slot.year}
//             </div>
//           </div>
//         )}

//         <button
//           type="button"
//           onClick={onClose}
//           className="relative mt-6 inline-flex h-12 items-center justify-center rounded-full bg-[#9fb3ff] px-7 text-sm font-black text-[#030305] shadow-[0_16px_42px_rgba(159,179,255,0.18)] transition hover:scale-[1.02] hover:bg-[#cbd8ff]"
//         >
//           Done
//         </button>
//       </div>
//     </div>
//   )
// }

// const StepTimeline = ({ step }) => {
//   return (
//     <div className="overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
//       <div className="flex min-w-max items-center gap-2 rounded-[18px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/6 p-1.5">
//         {STEP_TITLES.map((label, index) => {
//           const active = index === step
//           const done = index < step

//           return (
//             <div
//               key={label}
//               className={`flex items-center gap-2 rounded-[14px] px-3 py-2 text-xs font-bold transition ${
//                 active
//                   ? "bg-[#9fb3ff] text-[#030305] shadow-[0_12px_28px_rgba(159,179,255,0.18)]"
//                   : done
//                   ? "bg-[#9fb3ff]/12 text-[#e2ebff]/82"
//                   : "text-[#cbd8ff]/44"
//               }`}
//             >
//               <span>{index + 1}</span>
//               <span>{label}</span>
//             </div>
//           )
//         })}
//       </div>
//     </div>
//   )
// }

// const InputField = ({ label, value, onChange, placeholder }) => (
//   <div>
//     <label className="mb-2 block text-sm font-bold text-[#e2ebff]/76">
//       {label}
//     </label>
//     <input
//       value={value}
//       onChange={onChange}
//       placeholder={placeholder}
//       className="h-12 w-full rounded-[16px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 text-sm text-[#e2ebff]/84 outline-none transition placeholder:text-[#cbd8ff]/38 focus:border-[#9fb3ff]/58 focus:bg-[#9fb3ff]/11 focus:shadow-[0_0_0_4px_rgba(159,179,255,0.08)]"
//     />
//   </div>
// )

// const SelectField = ({ label, value, onChange, options }) => (
//   <div>
//     <label className="mb-2 block text-sm font-bold text-[#e2ebff]/76">
//       {label}
//     </label>
//     <select
//       value={value}
//       onChange={onChange}
//       className="h-12 w-full rounded-[16px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 text-sm text-[#e2ebff]/84 outline-none transition focus:border-[#9fb3ff]/58 focus:bg-[#9fb3ff]/11 focus:shadow-[0_0_0_4px_rgba(159,179,255,0.08)]"
//     >
//       <option value="" className="bg-[#07080d] text-[#e2ebff]">
//         Select
//       </option>
//       {options.map((item) =>
//         typeof item === "string" ? (
//           <option key={item} value={item} className="bg-[#07080d] text-[#e2ebff]">
//             {item}
//           </option>
//         ) : (
//           <option
//             key={item.value}
//             value={item.value}
//             className="bg-[#07080d] text-[#e2ebff]"
//           >
//             {item.label}
//           </option>
//         )
//       )}
//     </select>
//   </div>
// )

// const ChoiceGrid = ({ label, options, selected, onToggle }) => (
//   <div>
//     <label className="mb-3 block text-sm font-bold text-[#e2ebff]/76">
//       {label}
//     </label>
//     <div className="flex flex-wrap gap-2.5">
//       {options.map((item) => {
//         const value = typeof item === "string" ? item : item.value
//         const text = typeof item === "string" ? item : item.label
//         const isActive = selected.includes(value)

//         return (
//           <button
//             key={value}
//             type="button"
//             onClick={() => onToggle(value)}
//             className={`rounded-full border px-4 py-2.5 text-sm font-bold transition ${
//               isActive
//                 ? "border-[#9fb3ff] bg-[#9fb3ff] text-[#030305]"
//                 : "border-[#9fb3ff]/14 bg-[#9fb3ff]/8 text-[#e2ebff]/70 hover:bg-[#9fb3ff]/12"
//             }`}
//           >
//             {text}
//           </button>
//         )
//       })}
//     </div>
//   </div>
// )

// const PrimaryButton = ({ children, onClick, disabled = false }) => (
//   <button
//     type="button"
//     onClick={onClick}
//     disabled={disabled}
//     className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#9fb3ff] px-6 text-sm font-black text-[#030305] shadow-[0_16px_42px_rgba(159,179,255,0.18)] transition hover:scale-[1.01] hover:bg-[#cbd8ff] disabled:cursor-not-allowed disabled:opacity-50"
//   >
//     {children}
//   </button>
// )

// const SecondaryButton = ({ children, onClick }) => (
//   <button
//     type="button"
//     onClick={onClick}
//     className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-6 text-sm font-bold text-[#e2ebff]/78 transition hover:bg-[#9fb3ff]/12"
//   >
//     {children}
//   </button>
// )

// const SectionTitle = ({ title, icon: Icon }) => (
//   <section className="mt-10 mb-4 flex items-center gap-3 sm:mt-12">
//     <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#9fb3ff]/14 bg-[#9fb3ff]/8">
//       <Icon className="h-5 w-5 text-[#9fb3ff]" />
//     </div>
//     <h2 className="text-2xl font-black tracking-[-0.045em] text-[#eef3ff]/90 sm:text-4xl">
//       {title}
//     </h2>
//   </section>
// )

// const ReviewCard = ({ item }) => (
//   <div className="rounded-[20px] border border-[#9fb3ff]/14 bg-[#07080d]/86 p-4 shadow-[0_20px_72px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl">
//     <div className="flex items-start gap-3">
//       <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#9fb3ff]/8">
//         <Star className="h-4 w-4 text-[#9fb3ff]" />
//       </div>
//       <div className="min-w-0">
//         <h3 className="line-clamp-1 text-base font-black text-[#eef3ff]/88">
//           {item.name}
//         </h3>
//         <p className="mt-1 text-sm text-[#cbd8ff]/46">{item.designation}</p>
//       </div>
//     </div>
//     <p className="mt-3 line-clamp-3 text-sm leading-7 text-[#dce7ff]/64">
//       {item.reviewText}
//     </p>
//   </div>
// )

// const FaqItem = ({ item }) => (
//   <details className="group rounded-[20px] border border-[#9fb3ff]/14 bg-[#07080d]/86 p-4 shadow-[0_18px_64px_rgba(0,0,0,0.58),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl">
//     <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
//       <div className="flex min-w-0 items-center gap-3">
//         <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#9fb3ff]/8">
//           <CircleHelp className="h-5 w-5 text-[#9fb3ff]" />
//         </div>
//         <span className="text-left text-base font-black text-[#eef3ff]/88">
//           {item.question}
//         </span>
//       </div>
//       <ChevronRight className="h-5 w-5 shrink-0 text-[#cbd8ff]/56 transition group-open:rotate-90" />
//     </summary>
//     <p className="mt-3 pl-0 text-sm leading-7 text-[#dce7ff]/64 sm:pl-13">
//       {item.answer}
//     </p>
//   </details>
// )

// const LoadingPanel = ({ label }) => (
//   <div className="rounded-[20px] border border-[#9fb3ff]/14 bg-[#07080d]/86 p-6 text-center text-[#cbd8ff]/52 shadow-[0_18px_64px_rgba(0,0,0,0.58)] backdrop-blur-2xl">
//     {label}
//   </div>
// )

// const PageBackground = () => (
//   <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
//     <div className="absolute inset-0 bg-[#030305]" />
//     <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(159,179,255,0.16),transparent_34%),radial-gradient(circle_at_90%_20%,rgba(120,145,220,0.11),transparent_30%),radial-gradient(circle_at_0%_55%,rgba(95,120,190,0.10),transparent_34%)]" />
//     <div className="absolute inset-y-0 left-0 w-[58%] skew-x-[-12deg] bg-gradient-to-r from-transparent via-[#9fb3ff]/8 to-transparent blur-2xl" />
//     <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.16)_1px,transparent_0)] [background-size:28px_28px]" />
//     <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#10131c]/70 to-transparent" />
//   </div>
// )

// export default InquiryPage





import React, { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  ChevronRight,
  ChevronLeft,
  MessageCircle,
  CircleHelp,
  Star,
  CalendarDays,
  Sparkles,
  CheckCircle2,
  X,
  Send,
  CalendarCheck2,
  MessagesSquare,
  ArrowLeft,
} from "lucide-react"
import api from "../api/api"
import { useAuth } from "../context/AuthContext"

const WHATSAPP_NUMBER = "6282779520"

const ACTION_TYPES = {
  BOOK_SLOT: "book_slot",
  WHATSAPP: "whatsapp",
  SUBMIT: "submit",
}

const ACTION_OPTIONS = [
  {
    id: ACTION_TYPES.BOOK_SLOT,
    title: "Book Slot",
    description:
      "Choose your preferred month and date after completing the enquiry details.",
    icon: CalendarCheck2,
    cta: "Select Booking",
  },
  {
    id: ACTION_TYPES.WHATSAPP,
    title: "Chat with us on WhatsApp",
    description:
      "Save your enquiry details and continue the conversation instantly on WhatsApp.",
    icon: MessagesSquare,
    cta: "Select WhatsApp",
  },
  {
    id: ACTION_TYPES.SUBMIT,
    title: "Submit Your Enquiry",
    description:
      "Send your requirement to our team and we will contact you shortly.",
    icon: Send,
    cta: "Select Enquiry",
  },
]

const STEP_TITLES = [
  "Brand Info",
  "Audience",
  "Goals",
  "Stage",
  "Budget",
  "Preferences",
]

const BUSINESS_TYPES = [
  "Travel Agency",
  "Cafe / Restaurant",
  "Fashion Brand",
  "Education Brand",
  "Healthcare Brand",
  "Real Estate",
  "Tech / Startup",
  "Lifestyle Brand",
]

const AUDIENCE_TYPES = [
  "B2C (Consumer Focused)",
  "B2B (Business Focused)",
  "Mixed Audience",
]

const AUDIENCE_GROUPS = [
  "Youth",
  "Families",
  "Couples",
  "Professionals",
  "Students",
  "Premium Buyers",
  "Tourists",
  "Business Owners",
]

const GOALS = [
  "Brand Awareness",
  "Lead Generation",
  "Sales Promotion",
  "Audience Engagement",
  "Product Launch Visibility",
  "Premium Positioning",
]

const BRAND_STAGES = [
  "New Brand",
  "Growing Brand",
  "Established Brand",
  "Premium / Mature Brand",
]

const BUDGET_RANGES = [
  "Below ₹50,000",
  "₹50,000 - ₹1,00,000",
  "₹1,00,000 - ₹2,50,000",
  "₹2,50,000 - ₹5,00,000",
  "Above ₹5,00,000",
]

const PREFERRED_ACTIVITIES = ["Events", "Workshops", "Competitions"]

const PREFERRED_DESTINATIONS = [
  "Kochi",
  "Thrissur",
  "Bengaluru",
  "Chennai",
  "Coimbatore",
  "Kozhikode",
  "Ernakulam",
]

const InquiryPage = () => {
  const navigate = useNavigate()
  const { name, email, phone } = useAuth()

  const [step, setStep] = useState(0)
  const [loadingMeta, setLoadingMeta] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState("")

  const [selectedAction, setSelectedAction] = useState(ACTION_TYPES.SUBMIT)
  const [showSlotPicker, setShowSlotPicker] = useState(false)
  const [successModal, setSuccessModal] = useState(null)

  const [meta, setMeta] = useState({
    reviews: [],
    questionAnswers: [],
    schedules: [],
  })

  const [form, setForm] = useState({
    contactName: name || "",
    contactEmail: email || "",
    contactPhone: phone || "",
    brandName: "",
    businessType: "",
    targetAudienceType: "",
    audienceGroups: [],
    goals: [],
    brandStage: "",
    budgetRange: "",
    preferredActivities: [],
    preferredDestinations: [],
  })

  const [bookingForm, setBookingForm] = useState({
    bookingMonthNumber: "",
    bookingMonthLabel: "",
    bookingYear: "",
    bookingDate: "",
  })

  useEffect(() => {
    const fetchMeta = async () => {
      try {
        setLoadingMeta(true)
        const res = await api.get("/public/inquiry-meta")

        if (res.data.success) {
          setMeta(
            res.data.data || {
              reviews: [],
              questionAnswers: [],
              schedules: [],
            }
          )
        }
      } catch (error) {
        console.log(error)
      } finally {
        setLoadingMeta(false)
      }
    }

    fetchMeta()
  }, [])

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      contactName: prev.contactName || name || "",
      contactEmail: prev.contactEmail || email || "",
      contactPhone: prev.contactPhone || phone || "",
    }))
  }, [name, email, phone])

  const selectedSchedule = useMemo(() => {
    return (
      meta.schedules.find(
        (item) =>
          Number(item.monthNumber) === Number(bookingForm.bookingMonthNumber) &&
          Number(item.year) === Number(bookingForm.bookingYear)
      ) || null
    )
  }, [meta.schedules, bookingForm.bookingMonthNumber, bookingForm.bookingYear])

  const completionPercent = useMemo(() => {
    return Math.round(((step + 1) / STEP_TITLES.length) * 100)
  }, [step])

  const selectedActionData = useMemo(() => {
    return (
      ACTION_OPTIONS.find((item) => item.id === selectedAction) ||
      ACTION_OPTIONS[2]
    )
  }, [selectedAction])

  const handleInput = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  const handleMultiToggle = (key, value) => {
    setForm((prev) => {
      const exists = prev[key].includes(value)

      return {
        ...prev,
        [key]: exists
          ? prev[key].filter((item) => item !== value)
          : [...prev[key], value],
      }
    })
  }

  const validateStep = () => {
    if (step === 0) {
      if (!form.contactName.trim()) return "Contact name is required"
      if (!form.contactEmail.trim()) return "Contact email is required"
      if (!form.contactPhone.trim()) return "Contact phone is required"
      if (!form.brandName.trim()) return "Brand name is required"
      if (!form.businessType) return "Business type is required"
      if (!form.targetAudienceType) return "Target audience type is required"
    }

    if (step === 1) {
      if (!form.audienceGroups.length) return "Select at least one audience group"
    }

    if (step === 2) {
      if (!form.goals.length) return "Select at least one goal"
    }

    if (step === 3) {
      if (!form.brandStage) return "Select your brand stage"
    }

    if (step === 4) {
      if (!form.budgetRange) return "Select budget range"
    }

    if (step === 5) {
      if (!form.preferredActivities.length) {
        return "Select at least one preferred activity"
      }
    }

    return ""
  }

  const handleNext = () => {
    const error = validateStep()

    if (error) {
      setMessage(error)
      return
    }

    setMessage("")

    if (step < 5) {
      setStep((prev) => prev + 1)
    }
  }

  const handlePrev = () => {
    setMessage("")

    if (step > 0) {
      setStep((prev) => prev - 1)
    }
  }

  const handleActionSelect = (actionId) => {
    setSelectedAction(actionId)
    setShowSlotPicker(false)
    setMessage("")

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    })
  }

  const buildWhatsappMessage = (payload) => {
    return `Hello, I would like to make an inquiry.

Contact Name: ${payload.contactName}
Contact Email: ${payload.contactEmail}
Contact Phone: ${payload.contactPhone}

Brand Name: ${payload.brandName}
Business Type: ${payload.businessType}
Target Audience Type: ${payload.targetAudienceType}
Audience Groups: ${payload.audienceGroups.join(", ")}
Goals: ${payload.goals.join(", ")}
Brand Stage: ${payload.brandStage}
Budget Range: ${payload.budgetRange}
Preferred Activities: ${payload.preferredActivities.join(", ")}
Preferred Destinations: ${payload.preferredDestinations.join(", ")}
`
  }

  const handleFinalSubmit = async () => {
    const error = validateStep()

    if (error) {
      setMessage(error)
      return
    }

    if (selectedAction === ACTION_TYPES.BOOK_SLOT && !showSlotPicker) {
      setShowSlotPicker(true)
      setMessage("Select your preferred month and date to book your slot.")
      return
    }

    if (selectedAction === ACTION_TYPES.BOOK_SLOT) {
      if (
        !bookingForm.bookingMonthNumber ||
        !bookingForm.bookingMonthLabel ||
        !bookingForm.bookingYear ||
        !bookingForm.bookingDate
      ) {
        setMessage("Please select month and date")
        return
      }
    }

    try {
      setSubmitting(true)
      setMessage("")

      const payload = {
        ...form,
        whatsappNumber: WHATSAPP_NUMBER,
        bookingMonthNumber: bookingForm.bookingMonthNumber
          ? Number(bookingForm.bookingMonthNumber)
          : null,
        bookingMonthLabel: bookingForm.bookingMonthLabel,
        bookingYear: bookingForm.bookingYear
          ? Number(bookingForm.bookingYear)
          : null,
        bookingDate: bookingForm.bookingDate
          ? Number(bookingForm.bookingDate)
          : null,
      }

      let endpoint = "/public/inquiry/submit"

      if (selectedAction === ACTION_TYPES.WHATSAPP) {
        endpoint = "/public/inquiry/whatsapp"
      }

      if (selectedAction === ACTION_TYPES.BOOK_SLOT) {
        endpoint = "/public/inquiry/book-slot"
      }

      const res = await api.post(endpoint, payload)

      if (res.data.success) {
        if (selectedAction === ACTION_TYPES.WHATSAPP) {
          const whatsappText = buildWhatsappMessage(payload)
          const encodedText = encodeURIComponent(whatsappText)

          window.open(
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`,
            "_blank"
          )

          setSuccessModal({
            type: "whatsapp",
            title: "WhatsApp Enquiry Saved",
            description:
              "Your details are saved successfully. WhatsApp chat has been opened.",
          })
        }

        if (selectedAction === ACTION_TYPES.SUBMIT) {
          setSuccessModal({
            type: "submit",
            title: "Enquiry Submitted",
            description:
              "Your enquiry has been submitted successfully. Our team will contact you shortly.",
          })
        }

        if (selectedAction === ACTION_TYPES.BOOK_SLOT) {
          setSuccessModal({
            type: "booking",
            title: "Slot Booking Submitted",
            description:
              "Your slot booking enquiry has been submitted successfully. Our team will confirm the slot soon.",
            slot: {
              day: bookingForm.bookingDate,
              month: bookingForm.bookingMonthLabel,
              year: bookingForm.bookingYear,
            },
          })

          setBookingForm({
            bookingMonthNumber: "",
            bookingMonthLabel: "",
            bookingYear: "",
            bookingDate: "",
          })

          setShowSlotPicker(false)
        }
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to submit")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#030305] text-[#dce7ff] selection:bg-[#9fb3ff]/25 selection:text-white">
      <PageBackground />

      {successModal && (
        <ActionSuccessModal
          data={successModal}
          onClose={() => setSuccessModal(null)}
        />
      )}

      <div className="relative z-10 mx-auto w-full max-w-[1540px] px-2 pb-12 pt-3 sm:px-5 sm:pt-5 lg:px-8">
        <section className="relative overflow-hidden rounded-[18px] border border-[#9fb3ff]/14 bg-[#07080d]/88 p-3 shadow-[0_18px_62px_rgba(0,0,0,0.66),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:rounded-[22px] sm:p-5 lg:p-6">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-18%,rgba(159,179,255,0.18),transparent_44%),linear-gradient(145deg,rgba(255,255,255,0.04),transparent_48%)]" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9fb3ff]/48 to-transparent" />

          <div className="relative mb-3 flex flex-col gap-3 sm:mb-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-3 text-[10px] font-black uppercase tracking-[0.14em] text-[#cbd8ff] backdrop-blur-2xl transition hover:bg-[#9fb3ff]/12 hover:text-[#eef3ff] sm:h-auto sm:gap-2 sm:px-3 sm:py-1.5 sm:text-[10px]"
                >
                  <ArrowLeft className="h-3.5 w-3.5 text-[#9fb3ff]" />
                  Details
                </button>

                <div className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-3 text-[10px] font-black uppercase tracking-[0.14em] text-[#cbd8ff] backdrop-blur-2xl sm:h-auto sm:gap-2 sm:px-3 sm:py-1.5 sm:text-[10px]">
                  <Sparkles className="h-3.5 w-3.5 text-[#9fb3ff]" />
                  Enquiry
                </div>
              </div>

              <h1 className="mt-2 text-2xl font-black leading-tight tracking-[-0.055em] text-[#eef3ff]/90 sm:mt-3 sm:text-4xl lg:text-5xl">
                Quick Enquiry
              </h1>

              <p className="mt-1.5 max-w-2xl text-xs leading-5 text-[#dce7ff]/58 sm:mt-2 sm:text-sm sm:leading-7">
                Fill the details once. Then continue with{" "}
                <span className="font-bold text-[#cbd8ff]">
                  {selectedActionData.title}
                </span>
                .
              </p>
            </div>

            <div className="rounded-[14px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:min-w-[170px] sm:rounded-[18px] sm:p-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#cbd8ff]/46 sm:text-[10px]">
                  Progress
                </span>
                <span className="text-xs font-black text-[#eef3ff]/88 sm:text-sm">
                  {completionPercent}%
                </span>
              </div>

              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-black/45 sm:mt-2">
                <div
                  className="h-full rounded-full bg-[#9fb3ff] transition-all duration-300"
                  style={{ width: `${completionPercent}%` }}
                />
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[16px] border border-[#9fb3ff]/14 bg-[#030305]/48 p-3 shadow-[0_16px_50px_rgba(0,0,0,0.52),inset_0_1px_0_rgba(255,255,255,0.06)] sm:rounded-[20px] sm:p-5">
            <StepTimeline step={step} />

            <div className="mt-3 flex flex-row items-end justify-between gap-3 sm:mt-4">
              <div className="min-w-0">
                <h2 className="text-xl font-black tracking-[-0.045em] text-[#eef3ff]/90 sm:text-3xl">
                  {step === 0 && "Brand Info"}
                  {step === 1 && "Target Audience"}
                  {step === 2 && "Marketing Goals"}
                  {step === 3 && "Brand Stage"}
                  {step === 4 && "Budget Planning"}
                  {step === 5 && "Preferences"}
                </h2>

                <p className="text-xs text-[#cbd8ff]/50 sm:text-sm">
                  Fill this step and continue.
                </p>
              </div>

              <div className="shrink-0 text-[10px] font-bold uppercase tracking-[0.14em] text-[#cbd8ff]/40 sm:text-xs sm:tracking-[0.16em]">
                {step + 1}/6
              </div>
            </div>

            <div className="mt-4 space-y-3 sm:mt-5 sm:space-y-4">
              {step === 0 && (
                <>
                  <div className="grid gap-2.5 md:grid-cols-3">
                    <InputField
                      label="Contact Name"
                      value={form.contactName}
                      onChange={(e) =>
                        handleInput("contactName", e.target.value)
                      }
                      placeholder="Enter contact name"
                    />

                    <InputField
                      label="Contact Email"
                      value={form.contactEmail}
                      onChange={(e) =>
                        handleInput("contactEmail", e.target.value)
                      }
                      placeholder="Enter contact email"
                    />

                    <InputField
                      label="Contact Phone"
                      value={form.contactPhone}
                      onChange={(e) =>
                        handleInput("contactPhone", e.target.value)
                      }
                      placeholder="Enter contact phone"
                    />
                  </div>

                  <InputField
                    label="Brand Name"
                    value={form.brandName}
                    onChange={(e) => handleInput("brandName", e.target.value)}
                    placeholder="Enter brand name"
                  />

                  <div className="grid gap-2.5 md:grid-cols-2">
                    <SelectField
                      label="Business Type"
                      value={form.businessType}
                      onChange={(e) =>
                        handleInput("businessType", e.target.value)
                      }
                      options={BUSINESS_TYPES}
                    />

                    <SelectField
                      label="Audience Type"
                      value={form.targetAudienceType}
                      onChange={(e) =>
                        handleInput("targetAudienceType", e.target.value)
                      }
                      options={AUDIENCE_TYPES}
                    />
                  </div>
                </>
              )}

              {step === 1 && (
                <ChoiceGrid
                  label="Audience Groups"
                  options={AUDIENCE_GROUPS}
                  selected={form.audienceGroups}
                  onToggle={(value) => handleMultiToggle("audienceGroups", value)}
                />
              )}

              {step === 2 && (
                <ChoiceGrid
                  label="Goals"
                  options={GOALS}
                  selected={form.goals}
                  onToggle={(value) => handleMultiToggle("goals", value)}
                />
              )}

              {step === 3 && (
                <ChoiceGrid
                  label="Brand Stage"
                  options={BRAND_STAGES}
                  selected={form.brandStage ? [form.brandStage] : []}
                  onToggle={(value) => handleInput("brandStage", value)}
                />
              )}

              {step === 4 && (
                <ChoiceGrid
                  label="Budget Range"
                  options={BUDGET_RANGES}
                  selected={form.budgetRange ? [form.budgetRange] : []}
                  onToggle={(value) => handleInput("budgetRange", value)}
                />
              )}

              {step === 5 && (
                <>
                  <ChoiceGrid
                    label="Preferred Activities"
                    options={PREFERRED_ACTIVITIES}
                    selected={form.preferredActivities}
                    onToggle={(value) =>
                      handleMultiToggle("preferredActivities", value)
                    }
                  />

                  <ChoiceGrid
                    label="Preferred Destinations"
                    options={PREFERRED_DESTINATIONS}
                    selected={form.preferredDestinations}
                    onToggle={(value) =>
                      handleMultiToggle("preferredDestinations", value)
                    }
                  />
                </>
              )}
            </div>

            {step === 5 &&
              selectedAction === ACTION_TYPES.BOOK_SLOT &&
              showSlotPicker && (
                <div className="mt-4 rounded-[16px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/6 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:mt-5 sm:rounded-[20px] sm:p-4">
                  <div className="mb-3 sm:mb-4">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#cbd8ff]/72">
                      <CalendarDays className="h-3.5 w-3.5 text-[#9fb3ff]" />
                      Slot Selection
                    </div>

                    <h3 className="mt-2 text-xl font-black tracking-[-0.045em] text-[#eef3ff]/90 sm:mt-3 sm:text-2xl">
                      Select your preferred slot
                    </h3>
                  </div>

                  <div className="grid gap-3 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
                    <SelectField
                      label="Month"
                      value={
                        bookingForm.bookingMonthNumber &&
                        bookingForm.bookingYear
                          ? `${bookingForm.bookingMonthNumber}-${bookingForm.bookingYear}`
                          : ""
                      }
                      onChange={(e) => {
                        const value = e.target.value
                        const [monthNumber, year] = value.split("-")
                        const selected = meta.schedules.find(
                          (item) =>
                            Number(item.monthNumber) === Number(monthNumber) &&
                            Number(item.year) === Number(year)
                        )

                        setBookingForm((prev) => ({
                          ...prev,
                          bookingMonthNumber: monthNumber || "",
                          bookingMonthLabel: selected?.monthLabel || "",
                          bookingYear: year || "",
                          bookingDate: "",
                        }))
                      }}
                      options={meta.schedules.map((item) => ({
                        label: `${item.monthLabel} ${item.year}`,
                        value: `${item.monthNumber}-${item.year}`,
                      }))}
                    />

                    <div>
                      <label className="mb-2 block text-xs font-bold text-[#e2ebff]/76 sm:text-sm">
                        Date
                      </label>

                      {selectedSchedule ? (
                        <div className="flex flex-wrap gap-1.5 sm:gap-2">
                          {(selectedSchedule.dates || []).map((d) => {
                            const value = String(d)
                            const active =
                              String(bookingForm.bookingDate) === value

                            return (
                              <button
                                key={value}
                                type="button"
                                onClick={() =>
                                  setBookingForm((prev) => ({
                                    ...prev,
                                    bookingDate: value,
                                  }))
                                }
                                className={`h-10 min-w-10 rounded-[13px] border px-3 text-xs font-black transition sm:h-12 sm:min-w-12 sm:rounded-[16px] sm:px-4 sm:text-sm ${
                                  active
                                    ? "border-[#9fb3ff] bg-[#9fb3ff] text-[#030305]"
                                    : "border-[#9fb3ff]/14 bg-[#9fb3ff]/8 text-[#e2ebff]/70 hover:bg-[#9fb3ff]/12"
                                }`}
                              >
                                {value}
                              </button>
                            )
                          })}
                        </div>
                      ) : (
                        <div className="flex h-10 items-center rounded-[14px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-3 text-xs font-semibold text-[#cbd8ff]/44 sm:h-12 sm:rounded-[16px] sm:px-4 sm:text-sm">
                          Select month first
                        </div>
                      )}
                    </div>
                  </div>

                  {bookingForm.bookingDate && (
                    <div className="mt-3 rounded-[14px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-3 py-2.5 text-xs font-semibold text-[#dce7ff]/70 sm:mt-4 sm:rounded-[16px] sm:px-4 sm:py-3 sm:text-sm">
                      Selected: {bookingForm.bookingDate}{" "}
                      {bookingForm.bookingMonthLabel} {bookingForm.bookingYear}
                    </div>
                  )}
                </div>
              )}

            {message && (
              <div className="mt-3 rounded-[14px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-3 py-2.5 text-xs font-semibold text-[#e2ebff]/76 sm:mt-4 sm:rounded-[16px] sm:px-4 sm:py-3 sm:text-sm">
                {message}
              </div>
            )}

            <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-5 sm:flex sm:flex-row sm:justify-end sm:gap-3">
              {step > 0 && (
                <SecondaryButton onClick={handlePrev}>
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </SecondaryButton>
              )}

              {step < 5 ? (
                <PrimaryButton onClick={handleNext} className={step === 0 ? "col-span-2 sm:col-span-1" : ""}>
                  Next
                  <ChevronRight className="h-4 w-4" />
                </PrimaryButton>
              ) : (
                <PrimaryButton
                  onClick={handleFinalSubmit}
                  disabled={submitting}
                  className={step === 0 ? "col-span-2 sm:col-span-1" : ""}
                >
                  {submitting
                    ? "Submitting..."
                    : selectedAction === ACTION_TYPES.WHATSAPP
                    ? "Save & Open WhatsApp"
                    : selectedAction === ACTION_TYPES.BOOK_SLOT
                    ? showSlotPicker
                      ? "Confirm Slot Booking"
                      : "Continue to Slot Selection"
                    : "Submit Your Enquiry"}

                  {selectedAction === ACTION_TYPES.WHATSAPP ? (
                    <MessageCircle className="h-4 w-4" />
                  ) : selectedAction === ACTION_TYPES.BOOK_SLOT ? (
                    <CalendarDays className="h-4 w-4" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </PrimaryButton>
              )}
            </div>
          </div>
        </section>

        <section className="relative mt-6 overflow-hidden rounded-[22px] border border-[#9fb3ff]/14 bg-[#07080d]/88 p-4 shadow-[0_22px_82px_rgba(0,0,0,0.66),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:p-5 lg:p-6">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-18%,rgba(159,179,255,0.16),transparent_44%)]" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9fb3ff]/42 to-transparent" />

          <div className="relative mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#cbd8ff]/72">
                <CalendarDays className="h-3.5 w-3.5 text-[#9fb3ff]" />
                Choose Action
              </div>

              <h2 className="mt-3 text-2xl font-black tracking-[-0.045em] text-[#eef3ff]/90 sm:text-4xl">
                What would you like to do?
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-7 text-[#dce7ff]/58">
                Select one option. We will take you to the enquiry form first,
                then continue with your selected action.
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 py-2 text-sm font-bold text-[#e2ebff]/74">
              <CheckCircle2 className="h-4 w-4 text-[#9fb3ff]" />
              {selectedActionData.title}
            </div>
          </div>

          <div className="relative grid gap-4 md:grid-cols-3">
            {ACTION_OPTIONS.map((item) => {
              const Icon = item.icon
              const active = selectedAction === item.id

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleActionSelect(item.id)}
                  className={`group relative overflow-hidden rounded-[20px] border p-4 text-left shadow-[0_20px_72px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl transition hover:-translate-y-1 hover:scale-[1.01] ${
                    active
                      ? "border-[#9fb3ff]/58 bg-[#9fb3ff]/12"
                      : "border-[#9fb3ff]/14 bg-[#030305]/48 hover:bg-[#9fb3ff]/8"
                  }`}
                >
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(159,179,255,0.16),transparent_42%)] opacity-90" />

                  <div
                    className={`relative flex h-12 w-12 items-center justify-center rounded-[16px] border shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] ${
                      active
                        ? "border-[#9fb3ff] bg-[#9fb3ff] text-[#030305]"
                        : "border-[#9fb3ff]/16 bg-[#9fb3ff]/8 text-[#9fb3ff]"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="relative mt-4 text-xl font-black tracking-[-0.045em] text-[#eef3ff]/90">
                    {item.title}
                  </h3>

                  <p className="relative mt-2 text-sm leading-6 text-[#dce7ff]/58">
                    {item.description}
                  </p>

                  <div
                    className={`relative mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-black uppercase tracking-[0.12em] transition ${
                      active
                        ? "bg-[#9fb3ff] text-[#030305]"
                        : "bg-[#9fb3ff]/8 text-[#cbd8ff]/72 group-hover:bg-[#9fb3ff]/12"
                    }`}
                  >
                    {active ? "Selected" : item.cta}
                    <ChevronRight className="h-4 w-4" />
                  </div>
                </button>
              )
            })}
          </div>
        </section>

        <SectionTitle title="What Our Clients Say" icon={Star} />

        {loadingMeta ? (
          <LoadingPanel label="Loading reviews..." />
        ) : (
          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {(meta.reviews || []).slice(0, 6).map((item) => (
              <ReviewCard key={item._id} item={item} />
            ))}
          </section>
        )}

        <SectionTitle title="Questions & Answers" icon={CircleHelp} />

        {loadingMeta ? (
          <LoadingPanel label="Loading questions..." />
        ) : (
          <section className="space-y-3">
            {(meta.questionAnswers || []).map((item) => (
              <FaqItem key={item._id} item={item} />
            ))}
          </section>
        )}
      </div>

      <style>{`
        html { scroll-behavior: smooth; }

        .line-clamp-1{
          display:-webkit-box;
          -webkit-line-clamp:1;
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

const ActionSuccessModal = ({ data, onClose }) => {
  const icon =
    data.type === "whatsapp" ? "💬" : data.type === "booking" ? "🎉" : "✅"

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center overflow-hidden bg-black/82 px-4 backdrop-blur-lg">
      <div className="relative w-full max-w-[540px] overflow-hidden rounded-[28px] border border-[#9fb3ff]/14 bg-[#07080d] p-6 text-center shadow-[0_34px_110px_rgba(0,0,0,0.78),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:p-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(159,179,255,0.18),transparent_44%),linear-gradient(145deg,rgba(255,255,255,0.04),transparent_48%)]" />

        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 text-[#e2ebff]/72 transition hover:bg-[#9fb3ff]/12 hover:text-[#eef3ff]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#9fb3ff] text-3xl text-[#030305] shadow-[0_18px_60px_rgba(159,179,255,0.22)]">
          {icon}
        </div>

        <h2 className="relative mt-5 text-3xl font-black tracking-[-0.055em] text-[#eef3ff]/90 sm:text-4xl">
          {data.title}
        </h2>

        <p className="relative mt-3 text-sm leading-7 text-[#dce7ff]/66 sm:text-base">
          {data.description}
        </p>

        {data.slot && (
          <div className="relative mt-5 rounded-[20px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 p-4">
            <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#cbd8ff]/46">
              Selected Slot
            </div>

            <div className="mt-2 text-2xl font-black text-[#eef3ff]/90">
              {data.slot.day} {data.slot.month} {data.slot.year}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="relative mt-6 inline-flex h-12 items-center justify-center rounded-full bg-[#9fb3ff] px-7 text-sm font-black text-[#030305] shadow-[0_16px_42px_rgba(159,179,255,0.18)] transition hover:scale-[1.02] hover:bg-[#cbd8ff]"
        >
          Done
        </button>
      </div>
    </div>
  )
}

const StepTimeline = ({ step }) => {
  return (
    <div className="-mx-1 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0">
      <div className="flex min-w-max items-center gap-1.5 rounded-[14px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/6 p-1 sm:gap-2 sm:rounded-[18px] sm:p-1.5">
        {STEP_TITLES.map((label, index) => {
          const active = index === step
          const done = index < step

          return (
            <div
              key={label}
              className={`flex items-center gap-1.5 rounded-[11px] px-2.5 py-1.5 text-[10px] font-bold transition sm:gap-2 sm:rounded-[14px] sm:px-3 sm:py-2 sm:text-xs ${
                active
                  ? "bg-[#9fb3ff] text-[#030305] shadow-[0_12px_28px_rgba(159,179,255,0.18)]"
                  : done
                  ? "bg-[#9fb3ff]/12 text-[#e2ebff]/82"
                  : "text-[#cbd8ff]/44"
              }`}
            >
              <span>{index + 1}</span>
              <span>{label}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

const InputField = ({ label, value, onChange, placeholder }) => (
  <div>
    <label className="mb-1.5 block text-xs font-bold text-[#e2ebff]/76 sm:mb-2 sm:text-sm">
      {label}
    </label>
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="h-10 w-full rounded-[14px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-3 text-xs text-[#e2ebff]/84 outline-none transition placeholder:text-[#cbd8ff]/38 focus:border-[#9fb3ff]/58 focus:bg-[#9fb3ff]/11 focus:shadow-[0_0_0_4px_rgba(159,179,255,0.08)] sm:h-12 sm:rounded-[16px] sm:px-4 sm:text-sm"
    />
  </div>
)

const SelectField = ({ label, value, onChange, options }) => (
  <div>
    <label className="mb-1.5 block text-xs font-bold text-[#e2ebff]/76 sm:mb-2 sm:text-sm">
      {label}
    </label>
    <select
      value={value}
      onChange={onChange}
      className="h-10 w-full rounded-[14px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-3 text-xs text-[#e2ebff]/84 outline-none transition focus:border-[#9fb3ff]/58 focus:bg-[#9fb3ff]/11 focus:shadow-[0_0_0_4px_rgba(159,179,255,0.08)] sm:h-12 sm:rounded-[16px] sm:px-4 sm:text-sm"
    >
      <option value="" className="bg-[#07080d] text-[#e2ebff]">
        Select
      </option>
      {options.map((item) =>
        typeof item === "string" ? (
          <option key={item} value={item} className="bg-[#07080d] text-[#e2ebff]">
            {item}
          </option>
        ) : (
          <option
            key={item.value}
            value={item.value}
            className="bg-[#07080d] text-[#e2ebff]"
          >
            {item.label}
          </option>
        )
      )}
    </select>
  </div>
)

const ChoiceGrid = ({ label, options, selected, onToggle }) => (
  <div>
    <label className="mb-2 block text-xs font-bold text-[#e2ebff]/76 sm:mb-3 sm:text-sm">
      {label}
    </label>
    <div className="flex flex-wrap gap-1.5 sm:gap-2.5">
      {options.map((item) => {
        const value = typeof item === "string" ? item : item.value
        const text = typeof item === "string" ? item : item.label
        const isActive = selected.includes(value)

        return (
          <button
            key={value}
            type="button"
            onClick={() => onToggle(value)}
            className={`rounded-full border px-3 py-2 text-xs font-bold transition sm:px-4 sm:py-2.5 sm:text-sm ${
              isActive
                ? "border-[#9fb3ff] bg-[#9fb3ff] text-[#030305]"
                : "border-[#9fb3ff]/14 bg-[#9fb3ff]/8 text-[#e2ebff]/70 hover:bg-[#9fb3ff]/12"
            }`}
          >
            {text}
          </button>
        )
      })}
    </div>
  </div>
)

const PrimaryButton = ({ children, onClick, disabled = false, className = "" }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className={`inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full bg-[#9fb3ff] px-4 text-xs font-black text-[#030305] shadow-[0_16px_42px_rgba(159,179,255,0.18)] transition hover:scale-[1.01] hover:bg-[#cbd8ff] disabled:cursor-not-allowed disabled:opacity-50 sm:h-12 sm:w-auto sm:gap-2 sm:px-6 sm:text-sm ${className}`}
  >
    {children}
  </button>
)

const SecondaryButton = ({ children, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-4 text-xs font-bold text-[#e2ebff]/78 transition hover:bg-[#9fb3ff]/12 sm:h-12 sm:w-auto sm:gap-2 sm:px-6 sm:text-sm"
  >
    {children}
  </button>
)

const SectionTitle = ({ title, icon: Icon }) => (
  <section className="mt-10 mb-4 flex items-center gap-3 sm:mt-12">
    <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#9fb3ff]/14 bg-[#9fb3ff]/8">
      <Icon className="h-5 w-5 text-[#9fb3ff]" />
    </div>
    <h2 className="text-2xl font-black tracking-[-0.045em] text-[#eef3ff]/90 sm:text-4xl">
      {title}
    </h2>
  </section>
)

const ReviewCard = ({ item }) => (
  <div className="rounded-[20px] border border-[#9fb3ff]/14 bg-[#07080d]/86 p-4 shadow-[0_20px_72px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl">
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#9fb3ff]/8">
        <Star className="h-4 w-4 text-[#9fb3ff]" />
      </div>
      <div className="min-w-0">
        <h3 className="line-clamp-1 text-base font-black text-[#eef3ff]/88">
          {item.name}
        </h3>
        <p className="mt-1 text-sm text-[#cbd8ff]/46">{item.designation}</p>
      </div>
    </div>
    <p className="mt-3 line-clamp-3 text-sm leading-7 text-[#dce7ff]/64">
      {item.reviewText}
    </p>
  </div>
)

const FaqItem = ({ item }) => (
  <details className="group rounded-[20px] border border-[#9fb3ff]/14 bg-[#07080d]/86 p-4 shadow-[0_18px_64px_rgba(0,0,0,0.58),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl">
    <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#9fb3ff]/8">
          <CircleHelp className="h-5 w-5 text-[#9fb3ff]" />
        </div>
        <span className="text-left text-base font-black text-[#eef3ff]/88">
          {item.question}
        </span>
      </div>
      <ChevronRight className="h-5 w-5 shrink-0 text-[#cbd8ff]/56 transition group-open:rotate-90" />
    </summary>
    <p className="mt-3 pl-0 text-sm leading-7 text-[#dce7ff]/64 sm:pl-13">
      {item.answer}
    </p>
  </details>
)

const LoadingPanel = ({ label }) => (
  <div className="rounded-[20px] border border-[#9fb3ff]/14 bg-[#07080d]/86 p-6 text-center text-[#cbd8ff]/52 shadow-[0_18px_64px_rgba(0,0,0,0.58)] backdrop-blur-2xl">
    {label}
  </div>
)

const PageBackground = () => (
  <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
    <div className="absolute inset-0 bg-[#030305]" />
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(159,179,255,0.16),transparent_34%),radial-gradient(circle_at_90%_20%,rgba(120,145,220,0.11),transparent_30%),radial-gradient(circle_at_0%_55%,rgba(95,120,190,0.10),transparent_34%)]" />
    <div className="absolute inset-y-0 left-0 w-[58%] skew-x-[-12deg] bg-gradient-to-r from-transparent via-[#9fb3ff]/8 to-transparent blur-2xl" />
    <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.16)_1px,transparent_0)] [background-size:28px_28px]" />
    <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#10131c]/70 to-transparent" />
  </div>
)

export default InquiryPage