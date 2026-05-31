import React, { useEffect, useMemo, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Mail,
  Phone,
  Power,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserRound,
  Users,
} from "lucide-react"
import api from "../../api/api"

const ClientsTab = () => {
  const [clients, setClients] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState("")
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)
  const [actionLoadingId, setActionLoadingId] = useState("")

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalClients: 0,
    limit: 6,
    hasNextPage: false,
    hasPrevPage: false,
  })

  const fetchClients = async (currentPage = page, currentSearch = search) => {
    try {
      setLoading(true)
      setMessage("")

      const params = new URLSearchParams()
      params.set("page", String(currentPage))
      params.set("limit", "6")

      if (currentSearch.trim()) {
        params.set("search", currentSearch.trim())
      }

      const res = await api.get(`/admin/clients?${params.toString()}`)

      if (res.data.success) {
        setClients(res.data.data || [])
        setPagination(
          res.data.pagination || {
            currentPage: 1,
            totalPages: 1,
            totalClients: 0,
            limit: 6,
            hasNextPage: false,
            hasPrevPage: false,
          }
        )
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to fetch clients")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1)
      fetchClients(1, search)
    }, 350)

    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search])

  useEffect(() => {
    fetchClients(page, search)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page])

  const handleToggleBlock = async (id) => {
    try {
      setActionLoadingId(id)
      setMessage("")

      const res = await api.patch(`/admin/clients/${id}/toggle-block`)

      if (res.data.success) {
        setMessage(res.data.message)
        fetchClients(page, search)
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to update client block status"
      )
    } finally {
      setActionLoadingId("")
    }
  }

  const totalText = useMemo(() => {
    const count = pagination.totalClients || 0
    return `${count} ${count === 1 ? "client" : "clients"}`
  }, [pagination.totalClients])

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
                <Users className="relative h-7 w-7 text-rose-200" />
              </div>

              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 rounded-full border border-red-400/25 bg-red-500/10 px-3 py-1 text-[11px] font-medium text-rose-200">
                  <Sparkles className="h-3.5 w-3.5" />
                  Client Manager
                </div>

                <h2 className="mt-3 text-2xl font-semibold tracking-wide text-white">
                  View Clients
                </h2>

                <p className="mt-1 max-w-2xl text-sm text-white/58">
                  View all registered clients, search by name, and block or
                  unblock client access.
                </p>
              </div>
            </div>

            <div className="relative xl:min-w-[440px]">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by client name"
                className="h-12 w-full rounded-2xl border border-white/10 bg-white/5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-red-400/40 focus:bg-white/10"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/55">
              Showing{" "}
              <span className="font-semibold text-white">{totalText}</span>
            </div>

            <PaginationControls pagination={pagination} setPage={setPage} />
          </div>

          <AnimatePresence>
            {message && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className={`mt-4 flex items-start gap-3 rounded-[22px] border px-4 py-3 text-sm ${
                  message.toLowerCase().includes("blocked") ||
                  message.toLowerCase().includes("unblocked") ||
                  message.toLowerCase().includes("success")
                    ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-200"
                    : "border-rose-400/20 bg-rose-400/10 text-rose-200"
                }`}
              >
                {message.toLowerCase().includes("blocked") ||
                message.toLowerCase().includes("unblocked") ||
                message.toLowerCase().includes("success") ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                )}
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
                Loading clients...
              </div>
            </div>
          ) : clients.length === 0 ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-[24px] border border-dashed border-white/10 bg-white/5 text-center">
              <Users className="h-12 w-12 text-white/25" />
              <h4 className="mt-4 text-lg font-semibold text-white/85">
                No clients found
              </h4>
              <p className="mt-1 max-w-md text-sm text-white/45">
                Registered clients will appear here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              {clients.map((client, index) => (
                <ClientCard
                  key={client._id}
                  client={client}
                  index={index}
                  actionLoadingId={actionLoadingId}
                  onToggleBlock={handleToggleBlock}
                />
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

const ClientCard = ({ client, index, actionLoadingId, onToggleBlock }) => {
  const isBlocked = Boolean(client.isBlocked)
  const isActive = Boolean(client.isActive)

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
        <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full border px-3 py-1 text-[11px] font-medium ${
                  isActive
                    ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-200"
                    : "border-amber-400/20 bg-amber-400/10 text-amber-200"
                }`}
              >
                {isActive ? "Verified" : "Not Verified"}
              </span>

              <span
                className={`rounded-full border px-3 py-1 text-[11px] font-medium ${
                  isBlocked
                    ? "border-rose-400/20 bg-rose-400/10 text-rose-200"
                    : "border-sky-400/20 bg-sky-400/10 text-sky-200"
                }`}
              >
                {isBlocked ? "Blocked" : "Unblocked"}
              </span>

              <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] text-white/70">
                {client.role || "client"}
              </span>
            </div>

            <h3 className="mt-3 text-xl font-semibold tracking-wide text-white">
              {client.name || "N/A"}
            </h3>

            <p className="mt-1 text-sm text-white/50">
              Joined: {formatDateTime(client.createdAt)}
            </p>
          </div>

          <button
            onClick={() => onToggleBlock(client._id)}
            disabled={actionLoadingId === client._id}
            className={`inline-flex h-11 items-center justify-center gap-2 rounded-2xl border px-4 text-sm font-medium text-white backdrop-blur-xl transition disabled:cursor-not-allowed disabled:opacity-60 ${
              isBlocked
                ? "border-emerald-400/25 bg-emerald-400/12 hover:bg-emerald-400/18"
                : "border-red-400/25 bg-red-500/15 hover:bg-red-500/20"
            }`}
          >
            {actionLoadingId === client._id ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : isBlocked ? (
              <ShieldCheck className="h-4 w-4" />
            ) : (
              <ShieldAlert className="h-4 w-4" />
            )}

            {isBlocked ? "Unblock" : "Block"}
          </button>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          <InfoTile
            icon={<UserRound className="h-4 w-4 text-rose-200" />}
            label="Name"
            value={client.name}
          />
          <InfoTile
            icon={<Mail className="h-4 w-4 text-rose-200" />}
            label="Email"
            value={client.email}
          />
          <InfoTile
            icon={<Phone className="h-4 w-4 text-rose-200" />}
            label="Phone"
            value={client.phone}
          />
        </div>

        <div className="mt-3 grid gap-3 md:grid-cols-3">
          <InfoTile
            icon={<ShieldCheck className="h-4 w-4 text-rose-200" />}
            label="Active Status"
            value={isActive ? "Active / Verified" : "Inactive / OTP Pending"}
          />
          <InfoTile
            icon={<ShieldAlert className="h-4 w-4 text-rose-200" />}
            label="Blocked Status"
            value={isBlocked ? "Blocked" : "Not Blocked"}
          />
          <InfoTile
            icon={<Power className="h-4 w-4 text-rose-200" />}
            label="Last Updated"
            value={formatDateTime(client.updatedAt)}
          />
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

const formatDateTime = (value) => {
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

export default ClientsTab