import React, { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Activity,
  UploadCloud,
  Image as ImageIcon,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ShieldCheck,
  Power,
  ChevronLeft,
  ChevronRight,
  Pencil,
  X,
} from "lucide-react"
import api from "../../api/api"

const CreateActivityTab = () => {
  const fileInputRef = useRef(null)
  const editFileInputRef = useRef(null)

  const [formData, setFormData] = useState({
    name: "",
  })
  const [selectedFile, setSelectedFile] = useState(null)
  const [preview, setPreview] = useState("")

  const [activities, setActivities] = useState([])
  const [loading, setLoading] = useState(false)
  const [fetchLoading, setFetchLoading] = useState(true)
  const [actionLoadingId, setActionLoadingId] = useState("")
  const [message, setMessage] = useState("")

  const [page, setPage] = useState(1)
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false,
  })

  const [editModalOpen, setEditModalOpen] = useState(false)
  const [editingActivity, setEditingActivity] = useState(null)
  const [editSelectedFile, setEditSelectedFile] = useState(null)
  const [editPreview, setEditPreview] = useState("")

  const fetchActivities = async (currentPage = page) => {
    try {
      setFetchLoading(true)
      const res = await api.get(`/admin/activity?page=${currentPage}&limit=3`)

      if (res.data.success) {
        setActivities(res.data.data || [])
        setPagination(
          res.data.pagination || {
            currentPage: 1,
            totalPages: 1,
            hasNextPage: false,
            hasPrevPage: false,
          }
        )
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to fetch activities")
    } finally {
      setFetchLoading(false)
    }
  }

  useEffect(() => {
    fetchActivities(page)
  }, [page])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setSelectedFile(file)
    setPreview(URL.createObjectURL(file))
    setMessage("")
  }

  const handleEditFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setEditSelectedFile(file)
    setEditPreview(URL.createObjectURL(file))
    setMessage("")
  }

  const resetForm = () => {
    setFormData({ name: "" })
    setSelectedFile(null)
    setPreview("")
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const closeEditModal = () => {
    setEditModalOpen(false)
    setEditingActivity(null)
    setEditSelectedFile(null)
    setEditPreview("")
    if (editFileInputRef.current) {
      editFileInputRef.current.value = ""
    }
  }

  const openEditModal = (activity) => {
    setEditingActivity(activity)
    setEditPreview(activity.backgroundImage)
    setEditSelectedFile(null)
    setEditModalOpen(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage("")

    if (!formData.name.trim()) {
      setMessage("Activity name is required")
      return
    }

    if (!selectedFile) {
      setMessage("Background image is required")
      return
    }

    try {
      setLoading(true)

      const sendData = new FormData()
      sendData.append("name", formData.name)
      sendData.append("backgroundImage", selectedFile)

      const res = await api.post("/admin/activity", sendData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })

      if (res.data.success) {
        setMessage(res.data.message)
        resetForm()
        setPage(1)
        fetchActivities(1)
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to create activity")
    } finally {
      setLoading(false)
    }
  }

  const handleToggleStatus = async (id) => {
    try {
      setActionLoadingId(id)
      setMessage("")
      const res = await api.patch(`/admin/activity/${id}/toggle`)
      if (res.data.success) {
        setMessage(res.data.message)
        fetchActivities(page)
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to update activity status"
      )
    } finally {
      setActionLoadingId("")
    }
  }

  const handleUpdateBackgroundImage = async () => {
    if (!editingActivity?._id) return

    if (!editSelectedFile) {
      setMessage("Please select a new background image")
      return
    }

    try {
      setActionLoadingId(editingActivity._id)
      setMessage("")

      const sendData = new FormData()
      sendData.append("backgroundImage", editSelectedFile)

      const res = await api.put(
        `/admin/activity/${editingActivity._id}/background-image`,
        sendData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      )

      if (res.data.success) {
        setMessage(res.data.message)
        closeEditModal()
        fetchActivities(page)
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Failed to update activity background image"
      )
    } finally {
      setActionLoadingId("")
    }
  }

  return (
    <div className="relative min-h-[520px] text-white">
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]">
        <div className="absolute -top-10 left-[-30px] h-40 w-40 rounded-full bg-red-500/14 blur-3xl" />
        <div className="absolute top-10 right-[-20px] h-44 w-44 rounded-full bg-rose-500/12 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-36 w-36 rounded-full bg-white/6 blur-3xl" />
      </div>

      <AnimatePresence>
        {editModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/60 px-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              className="relative w-full max-w-2xl overflow-hidden rounded-[30px] border border-white/10 bg-[#0f1016]/95 p-5 shadow-[0_30px_120px_rgba(0,0,0,0.45)]"
            >
              <div className="absolute -top-10 right-0 h-40 w-40 rounded-full bg-red-500/12 blur-3xl" />

              <div className="relative">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-red-400/25 bg-red-500/10 px-3 py-1 text-[11px] font-medium text-rose-200">
                      <Pencil className="h-3.5 w-3.5" />
                      Update Background Image
                    </div>
                    <h3 className="mt-3 text-2xl font-semibold text-white">
                      Edit Activity Image
                    </h3>
                    <p className="mt-1 text-sm text-white/55">
                      Activity name is fixed. Only background image can be updated.
                    </p>
                  </div>

                  <button
                    onClick={closeEditModal}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
                  <div className="space-y-4">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-white/75">
                        Activity Name
                      </label>
                      <input
                        type="text"
                        value={editingActivity?.name || ""}
                        disabled
                        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/65 outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-white/75">
                        New Background Image
                      </label>
                      <div className="overflow-hidden rounded-[22px] border border-dashed border-red-400/25 bg-white/5 p-4 transition hover:bg-white/10">
                        <input
                          ref={editFileInputRef}
                          type="file"
                          accept="image/png,image/jpeg,image/jpg,image/webp"
                          onChange={handleEditFileChange}
                          className="block w-full min-w-0 cursor-pointer text-sm text-white file:mr-3 file:mb-2 sm:file:mb-0 file:max-w-full file:truncate file:rounded-xl file:border-0 file:bg-red-500/15 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-red-500/20"
                        />

                        <div className="mt-3 text-xs text-white/45">
                          Allowed: png, jpg, jpeg, webp • Max size: 10MB
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={handleUpdateBackgroundImage}
                      disabled={actionLoadingId === editingActivity?._id}
                      className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl border border-red-400/30 bg-red-500/12 px-5 text-sm font-semibold text-white transition hover:bg-red-500/18 disabled:cursor-not-allowed disabled:opacity-55"
                    >
                      {actionLoadingId === editingActivity?._id ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Updating...
                        </>
                      ) : (
                        <>
                          <UploadCloud className="h-4 w-4" />
                          Update Background Image
                        </>
                      )}
                    </button>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-white/75">
                      Preview
                    </label>
                    <div className="overflow-hidden rounded-[24px] border border-white/10 bg-white/5">
                      {editPreview ? (
                        <img
                          src={editPreview}
                          alt="Preview"
                          className="h-[300px] w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-[300px] items-center justify-center text-white/35">
                          No preview available
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
                <Activity className="relative h-7 w-7 text-white" />
              </div>

              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 rounded-full border border-red-400/25 bg-red-500/10 px-3 py-1 text-[11px] font-medium text-rose-200">
                  <Sparkles className="h-3.5 w-3.5" />
                  Activity Manager
                </div>

                <h2 className="mt-3 text-2xl font-semibold tracking-wide text-white">
                  Create Activity
                </h2>
                <p className="mt-1 text-sm text-white/58">
                  Add activity name and one background image with premium admin
                  control.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:w-auto">
              {/* <MiniStat
                icon={<Activity className="h-4 w-4 text-rose-200" />}
                label="Listed"
                value={`${pagination.totalActivities || activities.length}`}
              /> */}
              {/* <MiniStat
                icon={<ShieldCheck className="h-4 w-4 text-rose-200" />}
                label="Active"
                value={`${activities.filter((item) => item.isActive).length}`}
              /> */}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-6 rounded-[24px] border border-white/10 bg-white/5 p-4 sm:p-5"
          >
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
              <div className="space-y-4 min-w-0">
                <div>
                  <label className="mb-2 block text-sm font-medium text-white/75">
                    Activity Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter activity name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-red-400/40 focus:bg-white/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-white/75">
                    Background Image
                  </label>

                  <div className="overflow-hidden rounded-[22px] border border-dashed border-red-400/25 bg-white/5 p-4 transition hover:bg-white/10">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/jpg,image/webp"
                      onChange={handleFileChange}
                      className="block w-full min-w-0 cursor-pointer text-sm text-white file:mr-3 file:mb-2 sm:file:mb-0 file:max-w-full file:truncate file:rounded-xl file:border-0 file:bg-red-500/15 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-red-500/20"
                    />

                    <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-white/45">
                      <UploadCloud className="h-4 w-4 shrink-0" />
                      <span className="break-words">
                        Allowed: png, jpg, jpeg, webp • Max size: 10MB
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl border border-red-400/30 bg-red-500/12 px-5 text-sm font-semibold text-white transition hover:bg-red-500/18 disabled:cursor-not-allowed disabled:opacity-55"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    <>
                      <UploadCloud className="h-4 w-4" />
                      Create Activity
                    </>
                  )}
                </button>
              </div>

              <div className="min-w-0">
                <label className="mb-2 block text-sm font-medium text-white/75">
                  Preview
                </label>

                <div className="overflow-hidden rounded-[24px] border border-white/10 bg-white/5">
                  {preview ? (
                    <img
                      src={preview}
                      alt="Preview"
                      className="h-[300px] w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-[300px] items-center justify-center text-center text-white/35">
                      <div>
                        <ImageIcon className="mx-auto h-10 w-10" />
                        <p className="mt-3 text-sm">Selected image preview will appear here</p>
                      </div>
                    </div>
                  )}
                </div>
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
                  message.toLowerCase().includes("success") ||
                  message.toLowerCase().includes("activated") ||
                  message.toLowerCase().includes("deactivated") ||
                  message.toLowerCase().includes("created") ||
                  message.toLowerCase().includes("updated")
                    ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-200"
                    : "border-rose-400/20 bg-rose-400/10 text-rose-200"
                }`}
              >
                {message.toLowerCase().includes("success") ||
                message.toLowerCase().includes("activated") ||
                message.toLowerCase().includes("deactivated") ||
                message.toLowerCase().includes("created") ||
                message.toLowerCase().includes("updated") ? (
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
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-xl font-semibold text-white">
                Activity List
              </h3>
              <p className="mt-1 text-sm text-white/55">
                Manage listed activities with status control and pagination.
              </p>
            </div>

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
                  {pagination.currentPage}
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
          </div>

          {fetchLoading ? (
            <div className="flex min-h-[240px] items-center justify-center rounded-[24px] border border-white/10 bg-white/5">
              <div className="flex items-center gap-3 text-white/70">
                <Loader2 className="h-5 w-5 animate-spin" />
                Loading activities...
              </div>
            </div>
          ) : activities.length === 0 ? (
            <div className="flex min-h-[240px] flex-col items-center justify-center rounded-[24px] border border-dashed border-white/10 bg-white/5 text-center">
              <ImageIcon className="h-12 w-12 text-white/25" />
              <h4 className="mt-4 text-lg font-semibold text-white/85">
                No activities found
              </h4>
              <p className="mt-1 max-w-md text-sm text-white/45">
                Create your first activity with a premium background image.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {activities.map((item, index) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: index * 0.05 }}
                  className="group relative overflow-hidden rounded-[26px] border border-white/10 bg-white/5 backdrop-blur-xl"
                >
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-red-500/10 blur-2xl" />

                  <div className="relative">
                    <div className="overflow-hidden">
                      <img
                        src={item.backgroundImage}
                        alt={item.name}
                        className="h-[220px] w-full object-cover transition duration-500 group-hover:scale-[1.05]"
                      />
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] text-white/80 backdrop-blur-xl">
                          Activity {index + 1}
                        </span>

                        <span
                          className={`rounded-full border px-3 py-1 text-[11px] backdrop-blur-xl ${
                            item.isActive
                              ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-200"
                              : "border-rose-400/20 bg-rose-400/10 text-rose-200"
                          }`}
                        >
                          {item.isActive ? "Active" : "Inactive"}
                        </span>
                      </div>

                      <h4 className="mt-3 text-lg font-semibold text-white">
                        {item.name}
                      </h4>

                      <div className="mt-4 flex flex-wrap gap-2">
                        <button
                          onClick={() => handleToggleStatus(item._id)}
                          disabled={actionLoadingId === item._id}
                          className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-xl transition hover:bg-white/15 disabled:opacity-60"
                        >
                          {actionLoadingId === item._id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Power className="h-4 w-4" />
                          )}
                          {item.isActive ? "Make Inactive" : "Make Active"}
                        </button>

                        <button
                          onClick={() => openEditModal(item)}
                          disabled={actionLoadingId === item._id}
                          className="inline-flex items-center gap-2 rounded-2xl border border-red-400/25 bg-red-500/15 px-4 py-2 text-sm font-medium text-white backdrop-blur-xl transition hover:bg-red-500/20 disabled:opacity-60"
                        >
                          <Pencil className="h-4 w-4" />
                          Edit Image
                        </button>
                      </div>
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

const MiniStat = ({ icon, label, value }) => {
  return (
    <div className="rounded-[20px] border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-xl">
      <div className="mb-1 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-white/40">
        {icon}
        <span>{label}</span>
      </div>
      <div className="text-sm font-semibold text-white">{value}</div>
    </div>
  )
}

export default CreateActivityTab