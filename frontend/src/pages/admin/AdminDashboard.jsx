import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  LogOut,
  LayoutDashboard,
  Clapperboard,
  Activity,
  Tags,
  PlusSquare,
  Film,
  Star,
  ShieldCheck,
  Sparkles,
  ChevronRight,
  Image as ImageIcon,
  MessageCircleQuestion,
  CalendarRange,
  Send,
MessagesSquare,
CalendarCheck2,
Users
} from "lucide-react";

import api from "../../api/api";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

import VideoCarouselTab from "./VideoCarouselTab";
import CreateActivityTab from "./CreateActivityTab";
import SponsorshipCategoriesTab from "./SponsorshipCategoriesTab";
import AddActivityTab from "./AddActivityTab";
import AddReelsTab from "./AddReelsTab";
import AddReviewsTab from "./AddReviewsTab";
import AddAboutUsImageTab from "./AddAboutUsImageTab";
import AddPromotionImageTab from "./AddPromotionImageTab";
import AddQuestionAnswerTab from "./AddQuestionAnswerTab";
import AddScheduleTab from "./AddScheduleTab";
import {
  SubmitEnquiriesTab,
  WhatsappEnquiriesTab,
  SlotBookingEnquiriesTab,
} from "./AdminEnquiryTabs"
import ClientsTab from "./ClientsTab"
const AdminDashboard = () => {
  const { userId, role, clearAuth } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("video-carousel");
  const [isPaused, setIsPaused] = useState(false);

  const tabs = useMemo(
    () => [
      {
        key: "video-carousel",
        label: "Video Carousel",
        icon: Clapperboard,
        component: <VideoCarouselTab />,
      },
      {
        key: "add-about-us-image",
        label: "Add AboutUs Image",
        icon: ImageIcon,
        component: <AddAboutUsImageTab />,
      },
      {
        key: "add-promotion-image",
        label: "Add Promotion Image",
        icon: ImageIcon,
        component: <AddPromotionImageTab />,
      },
      {
        key: "create-activity",
        label: "Create Activity",
        icon: Activity,
        component: <CreateActivityTab />,
      },
      {
        key: "sponsorship-categories",
        label: "Create Sponsorship Categories",
        icon: Tags,
        component: <SponsorshipCategoriesTab />,
      },
      {
        key: "add-activity",
        label: "Add Activity",
        icon: PlusSquare,
        component: <AddActivityTab />,
      },
      {
        key: "add-reels",
        label: "Add Reels",
        icon: Film,
        component: <AddReelsTab />,
      },
      {
        key: "add-reviews",
        label: "Add Reviews",
        icon: Star,
        component: <AddReviewsTab />,
      },
      {
        key: "add-question-answer",
        label: "Add Question Answer",
        icon: MessageCircleQuestion,
        component: <AddQuestionAnswerTab />,
      },
      {
        key: "add-schedule",
        label: "Add Schedule",
        icon: CalendarRange,
        component: <AddScheduleTab />,
      },
      {
  key: "submit-enquiries",
  label: "Submit Enquiries",
  icon: Send,
  component: <SubmitEnquiriesTab />,
},
{
  key: "whatsapp-enquiries",
  label: "WhatsApp Enquiries",
  icon: MessagesSquare,
  component: <WhatsappEnquiriesTab />,
},
{
  key: "slot-booking-enquiries",
  label: "Slot Booking Enquiries",
  icon: CalendarCheck2,
  component: <SlotBookingEnquiriesTab />,
},
{
  key: "clients",
  label: "View Clients",
  icon: Users,
  component: <ClientsTab />,
},
    ],
    [],
  );

  const activeComponent = tabs.find((tab) => tab.key === activeTab)
    ?.component || <VideoCarouselTab />;

  const marqueeTabs = [...tabs, ...tabs];

  const handleLogout = async () => {
    try {
      await api.post("/admin/logout");
      clearAuth();
      navigate("/adminLogin");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#07070A] text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#07070A] via-[#0B0B12] to-[#07070A]" />
        <div className="absolute inset-0 opacity-[0.14] bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.12)_1px,transparent_0)] [background-size:26px_26px]" />
        <div className="absolute inset-0 opacity-[0.08] bg-[conic-gradient(from_220deg_at_50%_50%,rgba(255,255,255,0.0),rgba(255,255,255,0.10),rgba(255,255,255,0.0))]" />
        <div className="absolute -top-20 left-[-60px] h-72 w-72 rounded-full bg-red-500/20 blur-3xl" />
        <div className="absolute top-[10%] right-[-80px] h-80 w-80 rounded-full bg-rose-500/18 blur-3xl" />
        <div className="absolute bottom-[8%] left-[8%] h-64 w-64 rounded-full bg-red-400/14 blur-3xl" />
        <div className="absolute bottom-[-80px] right-[10%] h-96 w-96 rounded-full bg-white/8 blur-3xl" />
        <div className="absolute left-1/2 top-1/3 h-48 w-48 -translate-x-1/2 rounded-full bg-rose-400/12 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1600px] px-4 py-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="overflow-hidden rounded-[30px] border border-white/10 bg-white/5 shadow-[0_30px_120px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
        >
          <div className="border-b border-white/10 px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex min-w-0 items-start gap-4">
                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-[22px] border border-red-400/20 bg-red-500/10">
                  <div className="absolute -inset-2 rounded-[24px] bg-red-500/10 blur-xl" />
                  <LayoutDashboard className="relative h-7 w-7 text-white" />
                </div>

                <div className="min-w-0">
                  <div className="inline-flex items-center gap-2 rounded-full border border-red-400/25 bg-red-500/10 px-3 py-1 text-[11px] font-medium text-rose-200">
                    <Sparkles className="h-3.5 w-3.5" />
                    Admin Panel
                  </div>

                  <h1 className="mt-3 text-2xl font-semibold tracking-wide text-white sm:text-3xl">
                    Admin Dashboard
                  </h1>

                  <p className="mt-1 text-sm text-white/58">
                    Manage content, activities, media, categories, and reviews
                    from one premium control center.
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 xl:w-auto">
                <InfoCard
                  icon={<ShieldCheck className="h-4 w-4 text-rose-200" />}
                  label="Role"
                  value={role || "admin"}
                />
                {/* <InfoCard
                  icon={<ChevronRight className="h-4 w-4 text-rose-200" />}
                  label="User ID"
                  value={userId || "N/A"}
                  truncate
                /> */}
                <button
                  onClick={handleLogout}
                  className="group flex items-center justify-center gap-2 rounded-2xl border border-red-400/25 bg-red-500/12 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-500/18"
                >
                  <LogOut className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  Logout
                </button>
              </div>
            </div>
          </div>

          <div className="border-b border-white/10 px-3 py-4 sm:px-4 lg:px-6">
            <div
              className="relative overflow-hidden rounded-[24px] border border-white/10 bg-white/5 p-2 backdrop-blur-xl"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#0B0B12] to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#0B0B12] to-transparent" />

              <div className="overflow-x-auto no-scrollbar">
                <div
                  className={`flex w-max items-center gap-3 ${
                    isPaused ? "paused-marquee" : "animate-marquee"
                  }`}
                >
                  {marqueeTabs.map((tab, index) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.key;

                    return (
                      <motion.button
                        key={`${tab.key}-${index}`}
                        whileHover={{ y: -4, rotateX: 6, rotateY: -6 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setActiveTab(tab.key)}
                        className={[
                          "group relative flex shrink-0 items-center gap-3 rounded-2xl border px-4 py-3 text-sm transition-transform duration-300 [transform-style:preserve-3d]",
                          isActive
                            ? "border-red-400/30 bg-red-500/14 text-white shadow-[0_18px_40px_rgba(239,68,68,0.16)]"
                            : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white",
                        ].join(" ")}
                      >
                        <span className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_60%)]" />
                        <span
                          className={[
                            "relative flex h-10 w-10 items-center justify-center rounded-xl border",
                            isActive
                              ? "border-red-400/25 bg-red-500/12"
                              : "border-white/10 bg-white/5",
                          ].join(" ")}
                        >
                          <Icon
                            className={[
                              "h-4.5 w-4.5",
                              isActive ? "text-rose-200" : "text-white/70",
                            ].join(" ")}
                          />
                        </span>

                        <span className="relative whitespace-nowrap font-medium">
                          {tab.label}
                        </span>

                        {isActive && (
                          <span className="absolute -inset-1 -z-10 rounded-[20px] bg-red-500/10 blur-xl" />
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-3 text-xs text-white/45">
              Tabs auto-move, pause on hover, and can also be scrolled manually.
            </div>
          </div>

          <div className="p-4 sm:p-5 lg:p-6">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="min-h-[520px] rounded-[28px] border border-white/10 bg-white/5 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5 lg:p-6"
            >
              {activeComponent}
            </motion.div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

        .animate-marquee {
          animation: marqueeMove 28s linear infinite;
        }

        .paused-marquee {
          animation: marqueeMove 28s linear infinite;
          animation-play-state: paused;
        }

        @keyframes marqueeMove {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

const InfoCard = ({ icon, label, value, truncate = false }) => {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-xl">
      <div className="mb-1 flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-white/40">
        {icon}
        <span>{label}</span>
      </div>
      <div
        className={`text-sm font-medium text-white ${
          truncate ? "truncate" : ""
        }`}
      >
        {value}
      </div>
    </div>
  );
};

export default AdminDashboard;
