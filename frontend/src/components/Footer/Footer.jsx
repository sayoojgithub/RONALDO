// import React from "react"
// import { motion } from "framer-motion"
// import {
//   MapPin,
//   Phone,
//   Mail,
//   Sparkles,
//   ChevronRight,
//   Globe,
//   Play,
//   Camera,
// } from "lucide-react"

// const Footer = () => {
//   return (
//     <footer className="relative overflow-hidden border-t border-white/10 bg-[#07070A] text-white">
//       <div className="pointer-events-none absolute inset-0">
//         <div className="absolute inset-0 bg-gradient-to-b from-[#07070A] via-[#0A0A10] to-[#050507]" />
//         <div className="absolute inset-0 opacity-[0.1] bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.12)_1px,transparent_0)] [background-size:26px_26px]" />
//         <div className="absolute bottom-[-60px] left-[-40px] h-52 w-52 rounded-full bg-red-500/14 blur-3xl" />
//         <div className="absolute right-[-60px] top-[-30px] h-56 w-56 rounded-full bg-rose-500/12 blur-3xl" />
//         <div className="absolute left-1/2 top-1/3 h-36 w-36 -translate-x-1/2 rounded-full bg-white/6 blur-3xl" />
//       </div>

//       <div className="relative z-10 mx-auto max-w-[1600px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
//         <motion.div
//           initial={{ opacity: 0, y: 18 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.15 }}
//           transition={{ duration: 0.45, ease: "easeOut" }}
//           className="overflow-hidden rounded-[30px] border border-white/10 bg-white/5 shadow-[0_30px_120px_rgba(0,0,0,0.42)] backdrop-blur-2xl"
//         >
//           <div className="grid gap-6 border-b border-white/10 p-5 sm:p-6 lg:grid-cols-[1.2fr_0.9fr_0.9fr_1fr] lg:p-8">
//             <div className="min-w-0">
//               <div className="inline-flex items-center gap-2 rounded-full border border-red-400/20 bg-red-500/10 px-3 py-1 text-[11px] font-medium text-rose-100">
//                 <Sparkles className="h-3.5 w-3.5" />
//                 Premium Travel Brand
//               </div>

//               <div className="mt-4 flex h-[56px] w-fit items-center justify-center rounded-[20px] border border-white/10 bg-white/5 px-5 backdrop-blur-xl">
//                 <span className="bg-gradient-to-r from-white via-rose-100 to-red-200 bg-clip-text text-lg font-semibold tracking-[0.34em] text-transparent sm:text-xl">
//                   LOGO
//                 </span>
//               </div>

//               <p className="mt-4 max-w-md text-sm leading-7 text-white/60">
//                 Discover memorable journeys, premium holiday experiences, and
//                 curated travel moments with a modern travel brand presence built
//                 for trust, elegance, and clarity.
//               </p>
//             </div>

//             <FooterBlock title="Quick Links">
//               <FooterLink label="Home" />
//               <FooterLink label="Destinations" />
//               <FooterLink label="Activities" />
//               <FooterLink label="Reviews" />
//             </FooterBlock>

//             <FooterBlock title="Support">
//               <FooterLink label="Contact Us" />
//               <FooterLink label="Terms & Conditions" />
//               <FooterLink label="Privacy Policy" />
//               <FooterLink label="Help Center" />
//             </FooterBlock>

//             <div>
//               <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/40">
//                 Contact
//               </h3>

//               <div className="mt-4 space-y-3">
//                 <InfoRow icon={<MapPin className="h-4 w-4" />} text="Thrissur, Kerala, India" />
//                 <InfoRow icon={<Phone className="h-4 w-4" />} text="+91 98765 43210" />
//                 <InfoRow icon={<Mail className="h-4 w-4" />} text="info@example.com" />
//               </div>

//               <div className="mt-5 flex items-center gap-3">
//                 <SocialIcon icon={<Camera className="h-4 w-4" />} />
//                 <SocialIcon icon={<Globe className="h-4 w-4" />} />
//                 <SocialIcon icon={<Play className="h-4 w-4" />} />
//               </div>
//             </div>
//           </div>

//           <div className="flex flex-col gap-3 px-5 py-4 text-sm text-white/50 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
//             <p>© 2026 Your Travel Brand. All rights reserved.</p>
//             <p>Designed with a premium glassmorphism experience.</p>
//           </div>
//         </motion.div>
//       </div>
//     </footer>
//   )
// }

// const FooterBlock = ({ title, children }) => {
//   return (
//     <div>
//       <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/40">
//         {title}
//       </h3>
//       <div className="mt-4 space-y-3">{children}</div>
//     </div>
//   )
// }

// const FooterLink = ({ label }) => {
//   return (
//     <div className="group inline-flex w-fit cursor-pointer items-center gap-2 text-sm text-white/62 transition hover:text-white">
//       <ChevronRight className="h-4 w-4 text-red-300/80 transition group-hover:translate-x-0.5" />
//       <span>{label}</span>
//     </div>
//   )
// }

// const InfoRow = ({ icon, text }) => {
//   return (
//     <div className="flex items-start gap-3 text-sm text-white/62">
//       <div className="mt-0.5 text-red-200">{icon}</div>
//       <span>{text}</span>
//     </div>
//   )
// }

// const SocialIcon = ({ icon }) => {
//   return (
//     <div className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white/70 transition hover:border-red-400/20 hover:bg-red-500/12 hover:text-white">
//       {icon}
//     </div>
//   )
// }

// export default Footer

// import React from "react"
// import { motion } from "framer-motion"
// import {
//   MapPin,
//   Phone,
//   Mail,
//   Sparkles,
//   ChevronRight,
//   Globe,
//   Play,
//   Camera,
//   Gem,
//   Crown,
// } from "lucide-react"

// const Footer = () => {
//   return (
//     <footer className="relative overflow-hidden border-t border-white/10 bg-[#07070A] text-white">
//       <div className="pointer-events-none absolute inset-0">
//         <div className="absolute inset-0 bg-gradient-to-b from-[#07070A] via-[#0A0A10] to-[#050507]" />
//         <div className="absolute inset-0 opacity-[0.1] bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.12)_1px,transparent_0)] [background-size:26px_26px]" />
//         <div className="absolute bottom-[-60px] left-[-40px] h-52 w-52 rounded-full bg-[#C0C0C0]/12 blur-3xl" />
//         <div className="absolute right-[-60px] top-[-30px] h-56 w-56 rounded-full bg-[#D4AF37]/12 blur-3xl" />
//         <div className="absolute left-1/2 top-1/3 h-36 w-36 -translate-x-1/2 rounded-full bg-white/6 blur-3xl" />
//       </div>

//       <div className="relative z-10 w-full px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
//         <motion.div
//           initial={{ opacity: 0, y: 18 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.15 }}
//           transition={{ duration: 0.45, ease: "easeOut" }}
//           className="w-full border border-white/10 bg-white/5 backdrop-blur-2xl"
//         >
//           <div className="grid gap-6 border-b border-white/10 p-5 sm:p-6 lg:grid-cols-[1.2fr_0.9fr_0.9fr_1fr] lg:p-8">
//             <div className="min-w-0">
//               <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/12 px-3 py-1 text-[11px] font-medium text-[#f5e6a8]">
//                 <Sparkles className="h-3.5 w-3.5" />
//                 Premium Travel Brand
//               </div>

//               <div className="mt-4 flex items-center gap-3">
//                 <div className="relative shrink-0">
//                   <div className="absolute -inset-2 rounded-2xl bg-[#D4AF37]/14 blur-xl" />
//                   <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
//                     <Gem className="h-5 w-5 text-white" />
//                   </div>
//                 </div>

//                 <div className="min-w-0">
//                   <div className="bg-gradient-to-r from-white via-[#f3e6b2] to-[#D4AF37] bg-clip-text text-lg font-semibold tracking-[0.28em] text-transparent sm:text-xl">
//                     LOGO
//                   </div>
//                   <div className="mt-1 text-xs text-white/50">
//                     Premium journeys • curated experiences
//                   </div>
//                 </div>
//               </div>

//               <p className="mt-4 max-w-md text-sm leading-7 text-white/60">
//                 Discover memorable journeys, premium holiday experiences, and
//                 curated travel moments with a luxury travel presence built for
//                 trust, elegance, and visual richness.
//               </p>

//               <div className="mt-5 flex flex-wrap gap-2">
//                 {["Luxury Travel", "Curated Routes", "Premium Support", "Trusted Brand"].map(
//                   (tag) => (
//                     <span
//                       key={tag}
//                       className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/65"
//                     >
//                       {tag}
//                     </span>
//                   )
//                 )}
//               </div>
//             </div>

//             <FooterBlock title="Quick Links">
//               <FooterLink label="Home" />
//               <FooterLink label="Destinations" />
//               <FooterLink label="Activities" />
//               <FooterLink label="Reviews" />
//             </FooterBlock>

//             <FooterBlock title="Support">
//               <FooterLink label="Contact Us" />
//               <FooterLink label="Terms & Conditions" />
//               <FooterLink label="Privacy Policy" />
//               <FooterLink label="Help Center" />
//             </FooterBlock>

//             <div>
//               <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/40">
//                 Contact
//               </h3>

//               <div className="mt-4 space-y-3">
//                 <InfoRow
//                   icon={<MapPin className="h-4 w-4" />}
//                   text="Thrissur, Kerala, India"
//                 />
//                 <InfoRow
//                   icon={<Phone className="h-4 w-4" />}
//                   text="+91 98765 43210"
//                 />
//                 <InfoRow
//                   icon={<Mail className="h-4 w-4" />}
//                   text="info@example.com"
//                 />
//               </div>

//               <div className="mt-5 flex items-center gap-3">
//                 <SocialIcon icon={<Camera className="h-4 w-4" />} />
//                 <SocialIcon icon={<Globe className="h-4 w-4" />} />
//                 <SocialIcon icon={<Play className="h-4 w-4" />} />
//               </div>

//               <div className="mt-5 rounded-[22px] border border-white/10 bg-white/5 p-4">
//                 <div className="flex items-center gap-2 text-sm font-semibold text-white">
//                   <Crown className="h-4 w-4 text-[#f5e6a8]" />
//                   Premium Assistance
//                 </div>
//                 <p className="mt-2 text-sm leading-6 text-white/60">
//                   Get help choosing the best travel plan, destination, or premium
//                   experience package.
//                 </p>
//                 <button className="mt-3 inline-flex items-center gap-2 rounded-2xl border border-[#D4AF37]/45 bg-[#D4AF37]/12 px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#D4AF37]/18">
//                   Contact Support
//                 </button>
//               </div>
//             </div>
//           </div>

//           <div className="flex flex-col gap-3 px-5 py-4 text-sm text-white/50 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
//             <p>© 2026 Your Travel Brand. All rights reserved.</p>
//             <p>Designed with a premium gold-glass luxury experience.</p>
//           </div>
//         </motion.div>
//       </div>
//     </footer>
//   )
// }

// const FooterBlock = ({ title, children }) => {
//   return (
//     <div>
//       <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-white/40">
//         {title}
//       </h3>
//       <div className="mt-4 space-y-3">{children}</div>
//     </div>
//   )
// }

// const FooterLink = ({ label }) => {
//   return (
//     <div className="group inline-flex w-fit cursor-pointer items-center gap-2 text-sm text-white/62 transition hover:text-white">
//       <ChevronRight className="h-4 w-4 text-[#f5e6a8] transition group-hover:translate-x-0.5" />
//       <span>{label}</span>
//     </div>
//   )
// }

// const InfoRow = ({ icon, text }) => {
//   return (
//     <div className="flex items-start gap-3 text-sm text-white/62">
//       <div className="mt-0.5 text-[#f5e6a8]">{icon}</div>
//       <span>{text}</span>
//     </div>
//   )
// }

// const SocialIcon = ({ icon }) => {
//   return (
//     <div className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white/70 transition hover:border-[#D4AF37]/35 hover:bg-[#D4AF37]/12 hover:text-white">
//       {icon}
//     </div>
//   )
// }

// export default Footer

import React from "react"
import { motion } from "framer-motion"
import {
  MapPin,
  Phone,
  Mail,
  Sparkles,
  ChevronRight,
  Globe,
  Play,
  Camera,
  Gem,
  Crown,
} from "lucide-react"
import { useNavigate } from "react-router-dom"

const Footer = () => {
  const navigate = useNavigate()

  return (
    <footer className="relative overflow-hidden border-t border-white/8 bg-[#030305] text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(35,55,160,0.26),transparent_42%),radial-gradient(circle_at_0%_70%,rgba(24,36,96,0.22),transparent_34%),linear-gradient(180deg,#030305,#050713)]" />
        <div className="absolute inset-0 opacity-[0.08] bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.18)_1px,transparent_0)] [background-size:28px_28px]" />
        <motion.div
          animate={{ x: ["-18%", "18%", "-18%"], opacity: [0.04, 0.12, 0.04] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-y-0 left-0 w-[58%] skew-x-[-12deg] bg-gradient-to-r from-transparent via-[#3454ff]/20 to-transparent blur-2xl"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1780px] px-4 py-8 sm:px-5 lg:px-8 lg:py-10">
        <motion.div
          initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="overflow-hidden rounded-[24px] border border-white/8 bg-white/[0.045] shadow-[0_28px_90px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl"
        >
          <div className="grid gap-6 border-b border-white/8 p-5 sm:p-6 lg:grid-cols-[1.25fr_0.8fr_0.8fr_1fr] lg:p-8">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#dbe6ff]">
                <Sparkles className="h-3.5 w-3.5 text-[#92a7ff]" />
                Premium Travel Platform
              </div>

              <div className="mt-4 flex items-center gap-3">
                <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[16px] border border-white/10 bg-[linear-gradient(145deg,#111c66,#081039_58%,#050816)] shadow-[0_18px_45px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(82,104,255,0.35),transparent_38%)]" />
                  <Gem className="relative h-5 w-5 text-white" />
                </div>

                <div className="min-w-0">
                  <div className="text-lg font-black uppercase tracking-[0.28em] text-white sm:text-xl">
                    LOGO
                  </div>
                  <div className="mt-1 text-xs text-white/45">
                    Premium journeys • curated experiences
                  </div>
                </div>
              </div>

              <p className="mt-4 max-w-md text-sm leading-7 text-white/58">
                Discover memorable journeys, premium holiday experiences, and
                curated travel moments through a clean platform-style experience.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {["Luxury Travel", "Curated Routes", "Premium Support", "Trusted Brand"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/8 bg-white/[0.045] px-3 py-1 text-xs text-white/58"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>

            <FooterBlock title="Quick Links">
              <FooterLink label="Home" onClick={() => navigate("/")} />
              <FooterLink label="Activities" onClick={() => navigate("/home")} />
              <FooterLink label="Inquiry" onClick={() => navigate("/inquiry")} />
              <FooterLink label="Reviews" onClick={() => navigate("/home")} />
            </FooterBlock>

            <FooterBlock title="Support">
              <FooterLink label="Contact Us" onClick={() => navigate("/inquiry")} />
              <FooterLink label="Terms & Conditions" />
              <FooterLink label="Privacy Policy" />
              <FooterLink label="Help Center" />
            </FooterBlock>

            <div>
              <h3 className="text-xs font-black uppercase tracking-[0.22em] text-white/36">
                Contact
              </h3>

              <div className="mt-4 space-y-3">
                <InfoRow
                  icon={<MapPin className="h-4 w-4" />}
                  text="Thrissur, Kerala, India"
                />
                <InfoRow
                  icon={<Phone className="h-4 w-4" />}
                  text="+91 98765 43210"
                />
                <InfoRow
                  icon={<Mail className="h-4 w-4" />}
                  text="info@example.com"
                />
              </div>

              <div className="mt-5 flex items-center gap-3">
                <SocialIcon icon={<Camera className="h-4 w-4" />} />
                <SocialIcon icon={<Globe className="h-4 w-4" />} />
                <SocialIcon icon={<Play className="h-4 w-4" />} />
              </div>

              <div className="mt-5 rounded-[18px] border border-white/8 bg-black/24 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Crown className="h-4 w-4 text-[#92a7ff]" />
                  Premium Assistance
                </div>
                <p className="mt-2 text-sm leading-6 text-white/56">
                  Get help choosing the best travel plan, destination, or premium
                  experience package.
                </p>
                <button
                  onClick={() => navigate("/inquiry")}
                  className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black text-black transition hover:scale-[1.02]"
                >
                  Contact Support
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 px-5 py-4 text-sm text-white/42 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <p>© 2026 Your Travel Brand. All rights reserved.</p>
            <p>Designed with a premium OTT-style travel experience.</p>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

const FooterBlock = ({ title, children }) => {
  return (
    <div>
      <h3 className="text-xs font-black uppercase tracking-[0.22em] text-white/36">
        {title}
      </h3>
      <div className="mt-4 space-y-3">{children}</div>
    </div>
  )
}

const FooterLink = ({ label, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex w-fit items-center gap-2 text-sm text-white/58 transition hover:text-white"
    >
      <ChevronRight className="h-4 w-4 text-[#92a7ff] transition group-hover:translate-x-0.5" />
      <span>{label}</span>
    </button>
  )
}

const InfoRow = ({ icon, text }) => {
  return (
    <div className="flex items-start gap-3 text-sm text-white/58">
      <div className="mt-0.5 text-[#92a7ff]">{icon}</div>
      <span>{text}</span>
    </div>
  )
}

const SocialIcon = ({ icon }) => {
  return (
    <div className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/[0.045] text-white/68 transition hover:bg-white/[0.09] hover:text-white">
      {icon}
    </div>
  )
}

export default Footer