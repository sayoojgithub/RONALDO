import React, { useEffect, useMemo, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  CalendarRange,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Pencil,
  Save,
  RotateCcw,
} from "lucide-react"
import api from "../../api/api"

const CURRENT_YEAR = new Date().getFullYear()

const MONTHS = [
  { value: 1, label: "January" },
  { value: 2, label: "February" },
  { value: 3, label: "March" },
  { value: 4, label: "April" },
  { value: 5, label: "May" },
  { value: 6, label: "June" },
  { value: 7, label: "July" },
  { value: 8, label: "August" },
  { value: 9, label: "September" },
  { value: 10, label: "October" },
  { value: 11, label: "November" },
  { value: 12, label: "December" },
]

const getDaysInMonth = (year, monthNumber) => {
  if (!monthNumber) return 0
  return new Date(year, monthNumber, 0).getDate()
}

const AddScheduleTab = () => {
  const [monthNumber, setMonthNumber] = useState("")
  const [selectedDates, setSelectedDates] = useState([])
  const [schedules, setSchedules] = useState([])
  const [loading, setLoading] = useState(false)
  const [fetchLoading, setFetchLoading] = useState(true)
  const [message, setMessage] = useState("")
  const [editingId, setEditingId] = useState("")

  const days = useMemo(() => {
    const totalDays = getDaysInMonth(CURRENT_YEAR, Number(monthNumber))
    return Array.from({ length: totalDays }, (_, index) => index + 1)
  }, [monthNumber])

  const fetchSchedules = async () => {
    try {
      setFetchLoading(true)
      const res = await api.get("/admin/schedule")
      if (res.data.success) {
        setSchedules(res.data.data || [])
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to fetch schedules")
    } finally {
      setFetchLoading(false)
    }
  }

  useEffect(() => {
    fetchSchedules()
  }, [])

  const toggleDate = (day) => {
    setSelectedDates((prev) =>
      prev.includes(day)
        ? prev.filter((item) => item !== day)
        : [...prev, day].sort((a, b) => a - b)
    )
  }

  const resetForm = () => {
    setMonthNumber("")
    setSelectedDates([])
    setEditingId("")
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage("")

    if (!monthNumber) {
      setMessage("Month is required")
      return
    }

    try {
      setLoading(true)

      const payload = {
        monthNumber: Number(monthNumber),
        dates: selectedDates,
      }

      const res = editingId
        ? await api.put(`/admin/schedule/${editingId}`, payload)
        : await api.post("/admin/schedule", payload)

      if (res.data.success) {
        setMessage(res.data.message)
        resetForm()
        fetchSchedules()
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to save schedule")
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (item) => {
    setEditingId(item._id)
    setMonthNumber(String(item.monthNumber))
    setSelectedDates(item.dates || [])
    setMessage("")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const isSuccessMessage =
    message.toLowerCase().includes("success") ||
    message.toLowerCase().includes("created") ||
    message.toLowerCase().includes("updated")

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
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-[20px] border border-red-400/20 bg-red-500/10">
                <div className="absolute -inset-2 rounded-[22px] bg-red-500/10 blur-xl" />
                <CalendarRange className="relative h-7 w-7 text-white" />
              </div>

              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 rounded-full border border-red-400/25 bg-red-500/10 px-3 py-1 text-[11px] font-medium text-rose-200">
                  <Sparkles className="h-3.5 w-3.5" />
                  Schedule Manager
                </div>

                <h2 className="mt-3 text-2xl font-semibold tracking-wide text-white">
                  {editingId ? "Edit Schedule" : "Add Schedule"}
                </h2>
                <p className="mt-1 text-sm text-white/58">
                  Select a month from {CURRENT_YEAR} and choose the dates for that month.
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-6 rounded-[24px] border border-white/10 bg-white/5 p-4 sm:p-5"
          >
            <div className="grid gap-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-white/75">
                  Select Month
                </label>
                <select
                  value={monthNumber}
                  onChange={(e) => {
                    setMonthNumber(e.target.value)
                    setSelectedDates([])
                  }}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition focus:border-red-400/40 focus:bg-white/10"
                >
                  <option value="" className="bg-[#111217]">
                    Select month
                  </option>
                  {MONTHS.map((month) => (
                    <option
                      key={month.value}
                      value={month.value}
                      className="bg-[#111217]"
                    >
                      {month.label} {CURRENT_YEAR}
                    </option>
                  ))}
                </select>
              </div>

              {monthNumber && (
                <div>
                  <label className="mb-3 block text-sm font-medium text-white/75">
                    Select Dates
                  </label>

                  <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 md:grid-cols-7 lg:grid-cols-8 xl:grid-cols-10">
                    {days.map((day) => {
                      const isSelected = selectedDates.includes(day)

                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => toggleDate(day)}
                          className={[
                            "h-12 rounded-2xl border text-sm font-semibold transition",
                            isSelected
                              ? "border-red-400/30 bg-red-500/15 text-white shadow-[0_12px_28px_rgba(239,68,68,0.14)]"
                              : "border-white/10 bg-white/5 text-white/75 hover:bg-white/10 hover:text-white",
                          ].join(" ")}
                        >
                          {day}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex h-[52px] items-center justify-center gap-2 rounded-2xl border border-red-400/30 bg-red-500/12 px-5 text-sm font-semibold text-white transition hover:bg-red-500/18 disabled:cursor-not-allowed disabled:opacity-55"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {editingId ? "Updating..." : "Saving..."}
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4" />
                      {editingId ? "Update Schedule" : "Create Schedule"}
                    </>
                  )}
                </button>

                {(editingId || monthNumber || selectedDates.length > 0) && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex h-[52px] items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/15"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reset
                  </button>
                )}
              </div>
            </div>
          </form>

          <AnimatePresence>
            {message && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className={`mt-4 flex items-start gap-3 rounded-[22px] border px-4 py-3 text-sm ${
                  isSuccessMessage
                    ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-200"
                    : "border-rose-400/20 bg-rose-400/10 text-rose-200"
                }`}
              >
                {isSuccessMessage ? (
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
          <div className="mb-5">
            <h3 className="text-xl font-semibold text-white">
              Saved Schedules
            </h3>
            <p className="mt-1 text-sm text-white/55">
              Edit the dates of any month from the current year.
            </p>
          </div>

          {fetchLoading ? (
            <div className="flex min-h-[240px] items-center justify-center rounded-[24px] border border-white/10 bg-white/5">
              <div className="flex items-center gap-3 text-white/70">
                <Loader2 className="h-5 w-5 animate-spin" />
                Loading schedules...
              </div>
            </div>
          ) : schedules.length === 0 ? (
            <div className="flex min-h-[240px] flex-col items-center justify-center rounded-[24px] border border-dashed border-white/10 bg-white/5 text-center">
              <CalendarRange className="h-12 w-12 text-white/25" />
              <h4 className="mt-4 text-lg font-semibold text-white/85">
                No schedules found
              </h4>
              <p className="mt-1 max-w-md text-sm text-white/45">
                Create your first month schedule.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {schedules.map((item, index) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: index * 0.05 }}
                  className="group relative overflow-hidden rounded-[26px] border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
                >
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-red-500/10 blur-2xl" />

                  <div className="relative">
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <div>
                        <div className="text-[11px] uppercase tracking-[0.16em] text-white/40">
                          Month
                        </div>
                        <h4 className="mt-1 text-xl font-semibold text-white">
                          {item.monthLabel} {item.year}
                        </h4>
                      </div>

                      <button
                        onClick={() => handleEdit(item)}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-red-400/25 bg-red-500/15 text-white transition hover:bg-red-500/20"
                      >
                        <Pencil className="h-4.5 w-4.5" />
                      </button>
                    </div>

                    <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
                      <div className="mb-3 text-[11px] uppercase tracking-[0.16em] text-white/40">
                        Selected Dates
                      </div>

                      {item.dates?.length ? (
                        <div className="flex flex-wrap gap-2">
                          {item.dates.map((day) => (
                            <span
                              key={day}
                              className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm font-medium text-white"
                            >
                              {day}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-white/45">
                          No dates selected
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default AddScheduleTab