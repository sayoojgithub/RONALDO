import React, { useEffect, useMemo, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  AlertCircle,
  BadgeIndianRupee,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Search,
  Send,
  Sparkles,
  Target,
  UserRound,
  Users,
} from "lucide-react"
import api from "../../api/api"

const TAB_CONFIG = {
  submit: {
    endpoint: "/admin/enquiries/submit",
    title: "Submit Enquiries",
    subtitle: "View all normal enquiry submissions from clients.",
    badge: "Normal Enquiry",
    icon: Send,
    accent: "text-rose-200",
  },
  whatsapp: {
    endpoint: "/admin/enquiries/whatsapp",
    title: "WhatsApp Enquiries",
    subtitle: "View enquiries where clients continued through WhatsApp.",
    badge: "WhatsApp Enquiry",
    icon: MessageCircle,
    accent: "text-emerald-200",
  },
  slot: {
    endpoint: "/admin/enquiries/slot-booking",
    title: "Slot Booking Enquiries",
    subtitle: "View enquiries with selected booking slots and sort by booking date.",
    badge: "Book Slot Enquiry",
    icon: CalendarDays,
    accent: "text-sky-200",
  },
}

export const SubmitEnquiriesTab = () => {
  return <EnquiryLeadTab type="submit" />
}

export const WhatsappEnquiriesTab = () => {
  return <EnquiryLeadTab type="whatsapp" />
}

export const SlotBookingEnquiriesTab = () => {
  return <EnquiryLeadTab type="slot" />
}

const EnquiryLeadTab = ({ type }) => {
  const config = TAB_CONFIG[type]
  const Icon = config.icon

  const [leads, setLeads] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState("")
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)
  const [sortDate, setSortDate] = useState("desc")

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    limit: 6,
    hasNextPage: false,
    hasPrevPage: false,
  })

  const isSlotTab = type === "slot"

  const fetchLeads = async (currentPage = page, currentSearch = search) => {
    try {
      setLoading(true)
      setMessage("")

      const params = new URLSearchParams()
      params.set("page", String(currentPage))
      params.set("limit", "6")

      if (currentSearch.trim()) {
        params.set("search", currentSearch.trim())
      }

      if (isSlotTab) {
        params.set("sortDate", sortDate)
      }

      const res = await api.get(`${config.endpoint}?${params.toString()}`)

      if (res.data.success) {
        setLeads(res.data.data || [])
        setPagination(
          res.data.pagination || {
            currentPage: 1,
            totalPages: 1,
            totalItems: 0,
            limit: 6,
            hasNextPage: false,
            hasPrevPage: false,
          }
        )
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to fetch enquiries")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1)
      fetchLeads(1, search)
    }, 350)

    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search])

  useEffect(() => {
    fetchLeads(page, search)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, sortDate])

  const totalText = useMemo(() => {
    const count = pagination.totalItems || 0
    return `${count} ${count === 1 ? "lead" : "leads"}`
  }, [pagination.totalItems])

  return (
    <div className="relative min-h-[520px] text-white">
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]">
        <div className="absolute -top-10 left-[-30px] h-40 w-40 rounded-full bg-red-500/14 blur-3xl" />
        <div className="absolute top-10 right-[-20px] h-44 w-44 rounded-full bg-rose-500/12 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-36 w-36 rounded-full bg-white/6 blur-3xl" />
      </div>

      <div className="relative space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-6"
        >
          <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
            <div className="flex items-start gap-4">
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-[20px] border border-red-400/20 bg-red-500/10">
                <div className="absolute -inset-2 rounded-[22px] bg-red-500/10 blur-xl" />
                <Icon className={`relative h-7 w-7 ${config.accent}`} />
              </div>

              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 rounded-full border border-red-400/25 bg-red-500/10 px-3 py-1 text-[11px] font-medium text-rose-200">
                  <Sparkles className="h-3.5 w-3.5" />
                  {config.badge}
                </div>

                <h2 className="mt-3 text-2xl font-semibold tracking-wide text-white">
                  {config.title}
                </h2>

                <p className="mt-1 max-w-2xl text-sm text-white/58">
                  {config.subtitle}
                </p>
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto] xl:min-w-[560px]">
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by name, email, or mobile number"
                  className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-red-400/40 focus:bg-white/10"
                />
              </div>

              {isSlotTab && (
                <select
                  value={sortDate}
                  onChange={(e) => {
                    setSortDate(e.target.value)
                    setPage(1)
                  }}
                  className="h-12 rounded-2xl border border-white/10 bg-white/5 px-4 text-sm font-medium text-white outline-none transition focus:border-red-400/40 focus:bg-white/10"
                >
                  <option value="desc" className="bg-[#0f1016] text-white">
                    Latest Booking Date
                  </option>
                  <option value="asc" className="bg-[#0f1016] text-white">
                    Upcoming Booking Date
                  </option>
                </select>
              )}
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/55">
              Showing{" "}
              <span className="font-semibold text-white">{totalText}</span>
            </div>

            <PaginationControls
              pagination={pagination}
              setPage={setPage}
            />
          </div>

          <AnimatePresence>
            {message && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mt-4 flex items-start gap-3 rounded-[22px] border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span className="break-words">{message}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.06 }}
          className="rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-6"
        >
          {loading ? (
            <div className="flex min-h-[300px] items-center justify-center rounded-[24px] border border-white/10 bg-white/5">
              <div className="flex items-center gap-3 text-white/70">
                <Loader2 className="h-5 w-5 animate-spin" />
                Loading enquiries...
              </div>
            </div>
          ) : leads.length === 0 ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-[24px] border border-dashed border-white/10 bg-white/5 text-center">
              <Icon className="h-12 w-12 text-white/25" />
              <h4 className="mt-4 text-lg font-semibold text-white/85">
                No enquiries found
              </h4>
              <p className="mt-1 max-w-md text-sm text-white/45">
                New client enquiries will appear here with complete details.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              {leads.map((lead, index) => (
                <EnquiryCard
                  key={lead._id}
                  lead={lead}
                  type={type}
                  index={index}
                />
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

const EnquiryCard = ({ lead, type, index }) => {
  const isSlot = type === "slot"
  const isWhatsapp = type === "whatsapp"

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: index * 0.04 }}
      className="group relative overflow-hidden rounded-[26px] border border-white/10 bg-white/5 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-5"
    >
      <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-red-500/10 blur-2xl" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_55%)]" />

      <div className="relative">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-red-400/25 bg-red-500/10 px-3 py-1 text-[11px] font-medium text-rose-200">
                {lead.sourceType || "Enquiry"}
              </span>

              {isWhatsapp && (
                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[11px] font-medium text-emerald-200">
                  WhatsApp Opened: {lead.whatsappOpened ? "Yes" : "No"}
                </span>
              )}

              {isSlot && (
                <span
                  className={`rounded-full border px-3 py-1 text-[11px] font-medium ${
                    lead.status === "Confirmed"
                      ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-200"
                      : lead.status === "Cancelled"
                      ? "border-rose-400/20 bg-rose-400/10 text-rose-200"
                      : "border-amber-400/20 bg-amber-400/10 text-amber-200"
                  }`}
                >
                  {lead.status || "Pending"}
                </span>
              )}
            </div>

            <h3 className="mt-3 text-xl font-semibold tracking-wide text-white">
              {lead.brandName || "N/A"}
            </h3>

            <p className="mt-1 text-sm text-white/50">
              Created: {formatCreatedAt(lead.createdAt)}
            </p>
          </div>

          {isSlot && (
            <div className="rounded-[20px] border border-sky-400/20 bg-sky-400/10 px-4 py-3 text-left sm:text-right">
              <div className="mb-1 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-sky-200/75 sm:justify-end">
                <CalendarDays className="h-3.5 w-3.5" />
                Booking Date
              </div>
              <div className="text-lg font-black text-white">
                {formatBookingDate(lead)}
              </div>
            </div>
          )}
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          <InfoTile
            icon={<UserRound className="h-4 w-4 text-rose-200" />}
            label="Contact Name"
            value={lead.contactName}
          />
          <InfoTile
            icon={<Mail className="h-4 w-4 text-rose-200" />}
            label="Email"
            value={lead.contactEmail}
          />
          <InfoTile
            icon={<Phone className="h-4 w-4 text-rose-200" />}
            label="Mobile"
            value={lead.contactPhone}
          />
        </div>

        <div className="mt-3 grid gap-3 md:grid-cols-3">
          <InfoTile
            icon={<Building2 className="h-4 w-4 text-rose-200" />}
            label="Business Type"
            value={lead.businessType}
          />
          <InfoTile
            icon={<Target className="h-4 w-4 text-rose-200" />}
            label="Audience Type"
            value={lead.targetAudienceType}
          />
          <InfoTile
            icon={<BadgeIndianRupee className="h-4 w-4 text-rose-200" />}
            label="Budget"
            value={lead.budgetRange || "N/A"}
          />
        </div>

        {isWhatsapp && (
          <div className="mt-3">
            <InfoTile
              icon={<MessageCircle className="h-4 w-4 text-emerald-200" />}
              label="WhatsApp Number"
              value={lead.whatsappNumber || "N/A"}
            />
          </div>
        )}

        {isSlot && (
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            <InfoTile
              icon={<CalendarDays className="h-4 w-4 text-sky-200" />}
              label="Month"
              value={`${lead.bookingMonthLabel || "N/A"} ${lead.bookingYear || ""}`}
            />
            <InfoTile
              icon={<Clock3 className="h-4 w-4 text-sky-200" />}
              label="Day"
              value={lead.bookingDay || "N/A"}
            />
            <InfoTile
              icon={<CheckCircle2 className="h-4 w-4 text-sky-200" />}
              label="Formatted Date"
              value={formatBookingDate(lead)}
            />
          </div>
        )}

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <ChipGroup
            title="Audience Groups"
            icon={<Users className="h-4 w-4" />}
            items={lead.audienceGroups}
          />
          <ChipGroup
            title="Goals"
            icon={<Target className="h-4 w-4" />}
            items={lead.goals}
          />
          <ChipGroup
            title="Preferred Activities"
            icon={<Sparkles className="h-4 w-4" />}
            items={lead.preferredActivities}
          />
          <ChipGroup
            title="Preferred Destinations"
            icon={<CalendarDays className="h-4 w-4" />}
            items={lead.preferredDestinations}
          />
        </div>

        <div className="mt-4 rounded-[20px] border border-white/10 bg-white/5 px-4 py-3">
          <div className="mb-1 text-[11px] uppercase tracking-[0.16em] text-white/40">
            Brand Stage
          </div>
          <div className="text-sm font-semibold text-white/80">
            {lead.brandStage || "N/A"}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

const InfoTile = ({ icon, label, value }) => {
  return (
    <div className="min-w-0 rounded-[20px] border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-xl">
      <div className="mb-1 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-white/40">
        {icon}
        <span>{label}</span>
      </div>
      <div className="break-words text-sm font-medium text-white/82">
        {value || "N/A"}
      </div>
    </div>
  )
}

const ChipGroup = ({ title, icon, items = [] }) => {
  return (
    <div className="rounded-[20px] border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
      <div className="mb-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-white/40">
        <span className="text-rose-200">{icon}</span>
        <span>{title}</span>
      </div>

      {items?.length ? (
        <div className="flex flex-wrap gap-2">
          {items.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="rounded-full border border-white/10 bg-white/7 px-3 py-1 text-xs font-medium text-white/70"
            >
              {item}
            </span>
          ))}
        </div>
      ) : (
        <div className="text-sm text-white/35">N/A</div>
      )}
    </div>
  )
}

const PaginationControls = ({ pagination, setPage }) => {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => pagination.hasPrevPage && setPage((prev) => prev - 1)}
        disabled={!pagination.hasPrevPage}
        className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/65">
        Page{" "}
        <span className="font-semibold text-white">
          {pagination.currentPage || 1}
        </span>{" "}
        / {pagination.totalPages || 1}
      </div>

      <button
        onClick={() => pagination.hasNextPage && setPage((prev) => prev + 1)}
        disabled={!pagination.hasNextPage}
        className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  )
}

const formatCreatedAt = (value) => {
  if (!value) return "N/A"

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return "N/A"

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

const formatBookingDate = (lead) => {
  const day = String(lead.bookingDay || "").padStart(2, "0")
  const month = String(lead.bookingMonthNumber || "").padStart(2, "0")
  const year = lead.bookingYear || ""

  if (!day || !month || !year) return "N/A"

  return `${day}/${month}/${year}`
}