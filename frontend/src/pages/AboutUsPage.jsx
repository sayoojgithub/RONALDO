import React from "react"
import { motion } from "framer-motion"
import { useNavigate } from "react-router-dom"
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  Camera,
  CheckCircle2,
  CircleDot,
  Crown,
  Eye,
  Flame,
  Gem,
  Handshake,
  Layers3,
  Megaphone,
  MessageCircle,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Zap,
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
  hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.45, ease: easeOutExpo },
  },
}

const staggerWrap = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
}

const PROBLEMS = [
  {
    title: "Visibility Gap",
    text: "People do not discover brands consistently.",
    icon: Eye,
  },
  {
    title: "Inefficient Spending",
    text: "Ads, influencers, and events are managed separately.",
    icon: Megaphone,
  },
  {
    title: "Content Gap",
    text: "Content gets created without real engagement.",
    icon: Camera,
  },
  {
    title: "Footfall Challenges",
    text: "Great products do not always attract customers.",
    icon: Users,
  },
  {
    title: "No Consistency",
    text: "Marketing is random, not planned.",
    icon: TrendingUp,
  },
  {
    title: "Lack of Community",
    text: "Brands struggle to build meaningful connections.",
    icon: Handshake,
  },
]

const TOUCHPOINTS = [
  {
    title: "Events",
    icon: CalendarDays,
  },
  {
    title: "Content",
    icon: Camera,
  },
  {
    title: "Communities",
    icon: Users,
  },
  {
    title: "Social Promotions",
    icon: Megaphone,
  },
  {
    title: "Challenges",
    icon: Zap,
  },
  {
    title: "Workshops",
    icon: Layers3,
  },
]

const STRATEGY_CARDS = [
  {
    title: "Mass Visibility",
    points: ["Large Events", "Launches", "Reach"],
    icon: Flame,
  },
  {
    title: "Deep Engagement",
    points: ["Communities", "Networking", "Trust Building"],
    icon: Handshake,
  },
  {
    title: "Hybrid Strategy",
    points: ["Best of Both Worlds", "Balanced Approach", "Max Impact"],
    icon: Crown,
  },
]

const WORKFLOW = [
  {
    step: "1",
    title: "Understand Your Brand",
    text: "We dive deep into your brand, audience, and goals.",
    icon: Users,
  },
  {
    step: "2",
    title: "Build Visibility Strategy",
    text: "We create a custom plan designed for impact.",
    icon: Target,
  },
  {
    step: "3",
    title: "Activate Through Events & Content",
    text: "We execute across events, communities, and digital.",
    icon: Rocket,
  },
  {
    step: "4",
    title: "Measure & Optimize",
    text: "We track results and continuously improve.",
    icon: TrendingUp,
  },
]

const ECOSYSTEM = [
  {
    title: "Fresh Culture",
    subtitle: "Flagship Event IP",
  },
  {
    title: "Neram Project",
    subtitle: "Community Platform",
  },
  {
    title: "Standout Thrissur",
    subtitle: "Digital Reach Engine",
  },
  {
    title: "Future Events",
    subtitle: "Future communities. Future experiences.",
  },
]

const AboutUsPage = () => {
  const navigate = useNavigate()

  return (
    <div className="about-ott-scroll min-h-screen overflow-x-hidden bg-[#030305] text-[#dce7ff] selection:bg-[#9fb3ff]/25 selection:text-white">
      <PageBackground />

      <div className="relative z-10 mx-auto w-full max-w-[1780px] px-3 pb-12 pt-4 sm:px-5 lg:px-8 xl:px-10">
        <motion.section
          variants={pageReveal}
          initial="hidden"
          animate="visible"
          className="relative overflow-hidden rounded-[22px] border border-[#9fb3ff]/14 bg-[#07080d]/88 p-4 shadow-[0_24px_90px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:p-6 lg:p-8"
        >
          <SectionGlow />

          <div className="relative grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <button
                type="button"
                onClick={() => navigate("/")}
                className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-4 py-2 text-[10px] font-black uppercase tracking-[0.16em] text-[#cbd8ff] shadow-[0_14px_40px_rgba(0,0,0,0.26)] backdrop-blur-2xl transition hover:bg-[#9fb3ff]/12 hover:text-[#eef3ff]"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-[#9fb3ff]" />
                Home
              </button>

              <div className="inline-flex items-center gap-2 rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-[#cbd8ff]/82 backdrop-blur-2xl">
                <Sparkles className="h-3.5 w-3.5 text-[#9fb3ff]" />
                Brand Visibility Platform
              </div>

              <h1 className="mt-5 max-w-5xl text-4xl font-black leading-[1.02] tracking-[-0.065em] text-[#eef3ff]/92 sm:text-6xl lg:text-7xl">
                We Are Building{" "}
                <span className="text-[#9fb3ff]">Visibility Infrastructure</span>{" "}
                For Brands.
              </h1>

              <p className="mt-5 max-w-3xl text-base font-bold leading-7 text-[#e6edff]/80 sm:text-lg">
                Events. Content. Community. Technology.
              </p>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#dce7ff]/58 sm:text-base">
                Helping brands stay visible consistently through real-world
                experiences, community engagement, and digital storytelling.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <PrimaryButton onClick={() => navigate("/promotion")}>
                  Build My Visibility Plan
                  <ArrowUpRight className="h-4 w-4" />
                </PrimaryButton>

                <SecondaryButton onClick={() => navigate("/")}>
                  Explore Opportunities
                  <ArrowRight className="h-4 w-4" />
                </SecondaryButton>
              </div>
            </div>

            <HeroVisual />
          </div>
        </motion.section>

        <AboutSection eyebrow="The Problem" className="mt-8">
          <div className="mb-5 max-w-3xl">
            <h2 className="text-3xl font-black leading-tight tracking-[-0.055em] text-[#eef3ff]/92 sm:text-5xl">
              Most brands don’t have a visibility problem.
              <span className="block text-[#9fb3ff]">
                They have a consistency problem.
              </span>
            </h2>
          </div>

          <motion.div
            variants={staggerWrap}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6"
          >
            {PROBLEMS.map((item) => (
              <ProblemCard key={item.title} item={item} />
            ))}
          </motion.div>
        </AboutSection>

        <AboutSection eyebrow="Old Model vs New Model">
          <div className="grid gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
            <ModelCard
              title="Old Model"
              muted
              items={["Ads", "Offers", "Discounts", "One-Time Campaigns"]}
            />

            <div className="flex items-center justify-center">
              <div className="rounded-full border border-[#9fb3ff]/16 bg-[#9fb3ff]/8 px-7 py-4 text-4xl font-black tracking-[-0.08em] text-[#9fb3ff] shadow-[0_20px_70px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
                VS
              </div>
            </div>

            <ModelCard
              title="New Model"
              items={[
                "Experiences",
                "Community Events",
                "Real Interaction",
                "Authentic Content",
                "Continuous Visibility",
              ]}
            />
          </div>
        </AboutSection>

        <AboutSection eyebrow="Our Philosophy">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <h2 className="text-3xl font-black leading-tight tracking-[-0.055em] text-[#eef3ff]/92 sm:text-5xl">
                One Partnership.
                <span className="block text-[#9fb3ff]">
                  Multiple Touchpoints.
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#dce7ff]/62 sm:text-base">
                Instead of working with multiple agencies, event organizers,
                creators, and communities, brands partner with one ecosystem.
              </p>
            </div>

            <motion.div
              variants={staggerWrap}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.12 }}
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
            >
              {TOUCHPOINTS.map((item) => (
                <TouchPointCard key={item.title} item={item} />
              ))}
            </motion.div>
          </div>
        </AboutSection>

        <AboutSection eyebrow="What We Really Do">
          <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <VisualPanel />

            <div>
              <h2 className="text-3xl font-black leading-tight tracking-[-0.055em] text-[#eef3ff]/92 sm:text-5xl">
                We Are Not Building Events And Content.
                <span className="block text-[#9fb3ff]">
                  We Are Building Brand Visibility Systems.
                </span>
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#dce7ff]/62 sm:text-base">
                Every event, workshop, challenge, and piece of content becomes
                part of a larger visibility strategy. Consistent. Measurable.
                Impactful.
              </p>
            </div>
          </div>
        </AboutSection>

        <AboutSection eyebrow="Brand Placement Strategists">
          <div className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
            <div>
              <h2 className="text-3xl font-black leading-tight tracking-[-0.055em] text-[#eef3ff]/92 sm:text-5xl">
                Not Every Brand Needs A Big Stage.
                <span className="block">Not Every Brand Fits A Small Room.</span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#dce7ff]/62 sm:text-base">
                We place brands where they perform best.
              </p>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              {STRATEGY_CARDS.map((item) => (
                <StrategyCard key={item.title} item={item} />
              ))}
            </div>
          </div>
        </AboutSection>

        <AboutSection eyebrow="How We Work">
          <motion.div
            variants={staggerWrap}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="grid gap-3 lg:grid-cols-4"
          >
            {WORKFLOW.map((item, index) => (
              <WorkStepCard
                key={item.step}
                item={item}
                showArrow={index !== WORKFLOW.length - 1}
              />
            ))}
          </motion.div>
        </AboutSection>

        <AboutSection eyebrow="Our Ecosystem">
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {ECOSYSTEM.map((item, index) => (
              <EcosystemCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </AboutSection>

        <motion.section
          variants={pageReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.14 }}
          className="relative mt-8 overflow-hidden rounded-[22px] border border-[#9fb3ff]/14 bg-[#07080d]/88 p-5 shadow-[0_24px_90px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl sm:p-7 lg:p-8"
        >
          <SectionGlow />

          <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-3xl font-black leading-tight tracking-[-0.055em] text-[#eef3ff]/92 sm:text-5xl">
                Brands Don’t Need More Marketing.
                <span className="block text-[#9fb3ff]">
                  They Need More Presence.
                </span>
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#dce7ff]/62 sm:text-base">
                Join brands building visibility through experiences,
                communities, and content.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <PrimaryButton onClick={() => navigate("/inquiry")}>
                <CalendarDays className="h-4 w-4" />
                Book Discovery Call
              </PrimaryButton>

              <SecondaryButton onClick={() => navigate("/inquiry")}>
                <MessageCircle className="h-4 w-4" />
                Chat With Our Team
              </SecondaryButton>
            </div>
          </div>
        </motion.section>
      </div>

      <style>{`
        html { scroll-behavior: smooth; }

        .about-ott-scroll {
          -webkit-font-smoothing: antialiased;
          text-rendering: geometricPrecision;
        }

        .about-ott-scroll * {
          -webkit-tap-highlight-color: transparent;
        }
      `}</style>
    </div>
  )
}

const AboutSection = ({ eyebrow, children, className = "" }) => {
  return (
    <motion.section
      variants={pageReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className={`relative mt-6 overflow-hidden rounded-[22px] border border-[#9fb3ff]/14 bg-[#07080d]/74 p-4 shadow-[0_22px_82px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-2xl sm:p-6 lg:p-7 ${className}`}
    >
      <SectionGlow />
      <div className="relative">
        <div className="mb-4 inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.22em] text-[#9fb3ff]">
          <CircleDot className="h-3.5 w-3.5" />
          {eyebrow}
        </div>
        {children}
      </div>
    </motion.section>
  )
}

const HeroVisual = () => {
  return (
    <div className="relative min-h-[360px] overflow-hidden rounded-[24px] border border-[#9fb3ff]/14 bg-[#030305]/52 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.64),inset_0_1px_0_rgba(255,255,255,0.06)] sm:min-h-[430px] lg:min-h-[520px]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_28%,rgba(159,179,255,0.18),transparent_34%),radial-gradient(circle_at_70%_70%,rgba(90,55,255,0.15),transparent_34%)]" />

      <motion.div
        animate={{ y: [0, -10, 0], rotate: [-1, 1, -1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-7 top-9 h-40 w-52 overflow-hidden rounded-[22px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 shadow-[0_22px_70px_rgba(0,0,0,0.55)] sm:h-48 sm:w-64"
      >
        <GradientScene label="Real Events" />
      </motion.div>

      <motion.div
        animate={{ y: [0, 12, 0], rotate: [1, -1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-12 left-5 h-44 w-52 overflow-hidden rounded-[22px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 shadow-[0_22px_70px_rgba(0,0,0,0.55)] sm:h-52 sm:w-64"
      >
        <GradientScene label="Real Impact" />
      </motion.div>

      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-1/2 flex h-56 w-40 -translate-x-1/2 -translate-y-1/2 flex-col justify-between rounded-[28px] border border-[#9fb3ff]/18 bg-[#10131c] p-3 shadow-[0_30px_90px_rgba(0,0,0,0.70),inset_0_1px_0_rgba(255,255,255,0.08)] sm:h-72 sm:w-52"
      >
        <div className="flex items-center justify-between">
          <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#cbd8ff]/62">
            Live Reach
          </div>
          <BadgeCheck className="h-4 w-4 text-[#9fb3ff]" />
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="h-12 rounded-[12px] bg-gradient-to-br from-[#9fb3ff]/28 via-[#3454ff]/14 to-transparent"
            />
          ))}
        </div>

        <div className="rounded-[18px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 p-3">
          <div className="text-2xl font-black text-[#eef3ff]">12.5K</div>
          <div className="text-xs text-[#cbd8ff]/50">Audience Reach</div>
        </div>
      </motion.div>

      <FloatingPill className="left-5 top-20" icon={CalendarDays} text="Real Events" />
      <FloatingPill className="right-5 bottom-24" icon={Users} text="Real People" />
      <FloatingPill className="left-1/2 top-8 -translate-x-1/2" icon={ShieldCheck} text="Real Trust" />
    </div>
  )
}

const GradientScene = ({ label }) => {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#9fb3ff]/28 via-[#10131c] to-[#030305]" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#030305] to-transparent" />
      <div className="absolute bottom-4 left-4 rounded-full border border-[#9fb3ff]/16 bg-black/50 px-3 py-1.5 text-xs font-bold text-[#e2ebff]/82 backdrop-blur-xl">
        {label}
      </div>
      <div className="absolute left-5 top-5 h-12 w-20 rounded-[14px] bg-[#9fb3ff]/18" />
      <div className="absolute right-5 top-14 h-16 w-28 rounded-[16px] bg-white/8" />
      <div className="absolute bottom-12 right-7 h-8 w-8 rounded-full bg-[#9fb3ff]/26" />
    </div>
  )
}

const FloatingPill = ({ className, icon: Icon, text }) => {
  return (
    <div
      className={`absolute hidden items-center gap-2 rounded-full border border-[#9fb3ff]/16 bg-black/54 px-3 py-2 text-xs font-bold text-[#e2ebff]/82 shadow-[0_18px_50px_rgba(0,0,0,0.42)] backdrop-blur-2xl sm:flex ${className}`}
    >
      <Icon className="h-4 w-4 text-[#9fb3ff]" />
      {text}
    </div>
  )
}

const ProblemCard = ({ item }) => {
  const Icon = item.icon

  return (
    <motion.div
      variants={softReveal}
      whileHover={{ y: -5, scale: 1.012 }}
      transition={{ type: "spring", stiffness: 190, damping: 22 }}
      className="rounded-[18px] border border-[#9fb3ff]/14 bg-[#030305]/46 p-4 shadow-[0_18px_60px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-2xl"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-[15px] border border-[#9fb3ff]/14 bg-[#9fb3ff]/8">
        <Icon className="h-5 w-5 text-[#9fb3ff]" />
      </div>

      <h3 className="mt-4 text-base font-black text-[#eef3ff]/90">
        {item.title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-[#dce7ff]/55">{item.text}</p>
    </motion.div>
  )
}

const ModelCard = ({ title, items, muted = false }) => {
  return (
    <div
      className={`rounded-[22px] border p-5 shadow-[0_20px_70px_rgba(0,0,0,0.52),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl ${
        muted
          ? "border-white/8 bg-white/[0.04]"
          : "border-[#9fb3ff]/18 bg-[#9fb3ff]/10"
      }`}
    >
      <h3
        className={`mb-4 text-center text-[11px] font-black uppercase tracking-[0.24em] ${
          muted ? "text-[#cbd8ff]/48" : "text-[#9fb3ff]"
        }`}
      >
        {title}
      </h3>

      <div className="space-y-3">
        {items.map((item) => (
          <div key={item} className="flex items-center gap-3">
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                muted ? "bg-white/8 text-white/50" : "bg-[#9fb3ff]/14 text-[#9fb3ff]"
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
            </div>
            <span className="text-sm font-bold text-[#e2ebff]/78">{item}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const TouchPointCard = ({ item }) => {
  const Icon = item.icon

  return (
    <motion.div
      variants={softReveal}
      whileHover={{ y: -5, scale: 1.014 }}
      transition={{ type: "spring", stiffness: 190, damping: 22 }}
      className="rounded-[18px] border border-[#9fb3ff]/14 bg-[#030305]/46 p-3 text-center shadow-[0_18px_60px_rgba(0,0,0,0.46),inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-2xl"
    >
      <div className="mx-auto flex h-16 w-full items-center justify-center rounded-[14px] bg-gradient-to-br from-[#9fb3ff]/20 via-[#3454ff]/10 to-transparent">
        <Icon className="h-6 w-6 text-[#9fb3ff]" />
      </div>
      <div className="mt-3 text-xs font-black text-[#e2ebff]/82">
        {item.title}
      </div>
    </motion.div>
  )
}

const VisualPanel = () => {
  return (
    <div className="relative min-h-[280px] overflow-hidden rounded-[22px] border border-[#9fb3ff]/14 bg-[#030305]/52 shadow-[0_24px_80px_rgba(0,0,0,0.64),inset_0_1px_0_rgba(255,255,255,0.06)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(159,179,255,0.22),transparent_35%),linear-gradient(145deg,#10131c,#030305)]" />
      <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#030305] to-transparent" />

      <div className="absolute bottom-5 left-5 right-5 rounded-[22px] border border-[#9fb3ff]/14 bg-black/48 p-4 backdrop-blur-2xl">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-3xl font-black text-[#eef3ff]">40+</div>
            <div className="text-xs text-[#cbd8ff]/48">Event Touchpoints</div>
          </div>
          <div>
            <div className="text-3xl font-black text-[#eef3ff]">12K+</div>
            <div className="text-xs text-[#cbd8ff]/48">Community Reach</div>
          </div>
          <div>
            <div className="text-3xl font-black text-[#eef3ff]">360°</div>
            <div className="text-xs text-[#cbd8ff]/48">Visibility</div>
          </div>
        </div>
      </div>
    </div>
  )
}

const StrategyCard = ({ item }) => {
  const Icon = item.icon

  return (
    <motion.div
      variants={softReveal}
      whileHover={{ y: -5, scale: 1.012 }}
      transition={{ type: "spring", stiffness: 190, damping: 22 }}
      className="rounded-[20px] border border-[#9fb3ff]/14 bg-[#030305]/46 p-4 shadow-[0_18px_60px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-2xl"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-[16px] border border-[#9fb3ff]/16 bg-[#9fb3ff]/8">
        <Icon className="h-5 w-5 text-[#9fb3ff]" />
      </div>

      <h3 className="mt-4 text-lg font-black text-[#eef3ff]/90">
        {item.title}
      </h3>

      <div className="mt-4 space-y-2">
        {item.points.map((point) => (
          <div key={point} className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#9fb3ff]" />
            <span className="text-sm text-[#dce7ff]/58">{point}</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

const WorkStepCard = ({ item, showArrow }) => {
  const Icon = item.icon

  return (
    <div className="relative">
      <motion.div
        variants={softReveal}
        whileHover={{ y: -5, scale: 1.012 }}
        transition={{ type: "spring", stiffness: 190, damping: 22 }}
        className="h-full rounded-[20px] border border-[#9fb3ff]/14 bg-[#030305]/46 p-4 shadow-[0_18px_60px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-2xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-[16px] border border-[#9fb3ff]/16 bg-[#9fb3ff]/8">
            <Icon className="h-5 w-5 text-[#9fb3ff]" />
          </div>

          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#9fb3ff] text-xs font-black text-[#030305]">
            {item.step}
          </div>
        </div>

        <h3 className="mt-4 text-base font-black text-[#eef3ff]/90">
          {item.title}
        </h3>

        <p className="mt-2 text-sm leading-6 text-[#dce7ff]/55">{item.text}</p>
      </motion.div>

      {showArrow && (
        <div className="absolute -right-5 top-1/2 hidden -translate-y-1/2 text-[#9fb3ff]/38 lg:block">
          <ArrowRight className="h-5 w-5" />
        </div>
      )}
    </div>
  )
}

const EcosystemCard = ({ item, index }) => {
  return (
    <motion.div
      variants={softReveal}
      whileHover={{ y: -5, scale: 1.012 }}
      transition={{ type: "spring", stiffness: 190, damping: 22 }}
      className="relative overflow-hidden rounded-[20px] border border-[#9fb3ff]/14 bg-[#030305]/46 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-2xl"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(159,179,255,0.14),transparent_42%)]" />
      <div className="relative">
        <div className="text-[10px] font-black uppercase tracking-[0.18em] text-[#cbd8ff]/42">
          {index + 1 < 10 ? `0${index + 1}` : index + 1}
        </div>

        <h3 className="mt-4 text-xl font-black tracking-[-0.035em] text-[#eef3ff]/90">
          {item.title}
        </h3>

        <p className="mt-2 text-sm leading-6 text-[#dce7ff]/58">
          {item.subtitle}
        </p>
      </div>
    </motion.div>
  )
}

const PrimaryButton = ({ children, onClick }) => {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -2, scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.16 }}
      onClick={onClick}
      className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#9fb3ff] px-6 text-sm font-black text-[#030305] shadow-[0_16px_42px_rgba(159,179,255,0.18)] transition hover:bg-[#cbd8ff]"
    >
      {children}
    </motion.button>
  )
}

const SecondaryButton = ({ children, onClick }) => {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -2, scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.16 }}
      onClick={onClick}
      className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#9fb3ff]/14 bg-[#9fb3ff]/8 px-6 text-sm font-black text-[#e2ebff]/82 shadow-[0_16px_42px_rgba(0,0,0,0.18)] transition hover:bg-[#9fb3ff]/12"
    >
      {children}
    </motion.button>
  )
}

const SectionGlow = () => {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-24%,rgba(159,179,255,0.18),transparent_42%),linear-gradient(145deg,rgba(255,255,255,0.045),transparent_46%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#9fb3ff]/48 to-transparent" />
    </>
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

export default AboutUsPage