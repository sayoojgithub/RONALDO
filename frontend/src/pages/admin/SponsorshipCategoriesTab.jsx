import React, { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Tags,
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
  Search,
} from "lucide-react"
import api from "../../api/api"

const SponsorshipCategoriesTab = () => {
  const [name, setName] = useState("")
  const [search, setSearch] = useState("")
  const [searchInput, setSearchInput] = useState("")
  const [categories, setCategories] = useState([])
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
    totalCategories: 0,
  })

  const [editModalOpen, setEditModalOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)
  const [editName, setEditName] = useState("")

  const fetchCategories = async (currentPage = page, currentSearch = search) => {
    try {
      setFetchLoading(true)
      const res = await api.get(
        `/admin/sponsorship-category?page=${currentPage}&search=${encodeURIComponent(
          currentSearch
        )}`
      )

      if (res.data.success) {
        setCategories(res.data.data || [])
        setPagination(
          res.data.pagination || {
            currentPage: 1,
            totalPages: 1,
            hasNextPage: false,
            hasPrevPage: false,
            totalCategories: 0,
          }
        )
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Failed to fetch sponsorship categories"
      )
    } finally {
      setFetchLoading(false)
    }
  }

  useEffect(() => {
    fetchCategories(page, search)
  }, [page, search])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage("")

    if (!name.trim()) {
      setMessage("Category name is required")
      return
    }

    try {
      setLoading(true)

      const res = await api.post("/admin/sponsorship-category", {
        name,
      })

      if (res.data.success) {
        setMessage(res.data.message)
        setName("")
        setPage(1)
        fetchCategories(1, search)
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Failed to create sponsorship category"
      )
    } finally {
      setLoading(false)
    }
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    setPage(1)
    setSearch(searchInput.trim())
  }

  const handleClearSearch = () => {
    setSearch("")
    setSearchInput("")
    setPage(1)
  }

  const handleToggleStatus = async (id) => {
    try {
      setActionLoadingId(id)
      setMessage("")
      const res = await api.patch(`/admin/sponsorship-category/${id}/toggle`)
      if (res.data.success) {
        setMessage(res.data.message)
        fetchCategories(page, search)
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Failed to update sponsorship category status"
      )
    } finally {
      setActionLoadingId("")
    }
  }

  const openEditModal = (category) => {
    setEditingCategory(category)
    setEditName(category.name)
    setEditModalOpen(true)
  }

  const closeEditModal = () => {
    setEditModalOpen(false)
    setEditingCategory(null)
    setEditName("")
  }

  const handleUpdateCategory = async () => {
    if (!editingCategory?._id) return

    if (!editName.trim()) {
      setMessage("Category name is required")
      return
    }

    try {
      setActionLoadingId(editingCategory._id)
      setMessage("")

      const res = await api.put(
        `/admin/sponsorship-category/${editingCategory._id}`,
        {
          name: editName,
        }
      )

      if (res.data.success) {
        setMessage(res.data.message)
        closeEditModal()
        fetchCategories(page, search)
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Failed to update sponsorship category"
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
              className="relative w-full max-w-xl overflow-hidden rounded-[30px] border border-white/10 bg-[#0f1016]/95 p-5 shadow-[0_30px_120px_rgba(0,0,0,0.45)]"
            >
              <div className="absolute -top-10 right-0 h-40 w-40 rounded-full bg-red-500/12 blur-3xl" />

              <div className="relative">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-red-400/25 bg-red-500/10 px-3 py-1 text-[11px] font-medium text-rose-200">
                      <Pencil className="h-3.5 w-3.5" />
                      Edit Category
                    </div>
                    <h3 className="mt-3 text-2xl font-semibold text-white">
                      Update Sponsorship Category
                    </h3>
                    <p className="mt-1 text-sm text-white/55">
                      Edit category name with the same premium admin flow.
                    </p>
                  </div>

                  <button
                    onClick={closeEditModal}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-white/75">
                      Category Name
                    </label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      placeholder="Enter category name"
                      className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-red-400/40 focus:bg-white/10"
                    />
                  </div>

                  <button
                    onClick={handleUpdateCategory}
                    disabled={actionLoadingId === editingCategory?._id}
                    className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl border border-red-400/30 bg-red-500/12 px-5 text-sm font-semibold text-white transition hover:bg-red-500/18 disabled:cursor-not-allowed disabled:opacity-55"
                  >
                    {actionLoadingId === editingCategory?._id ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Updating...
                      </>
                    ) : (
                      <>
                        <Pencil className="h-4 w-4" />
                        Update Category
                      </>
                    )}
                  </button>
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
                <Tags className="relative h-7 w-7 text-white" />
              </div>

              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 rounded-full border border-red-400/25 bg-red-500/10 px-3 py-1 text-[11px] font-medium text-rose-200">
                  <Sparkles className="h-3.5 w-3.5" />
                  Sponsorship Category Manager
                </div>

                <h2 className="mt-3 text-2xl font-semibold tracking-wide text-white">
                  Create Sponsorship Category
                </h2>
                <p className="mt-1 text-sm text-white/58">
                  Add, search, edit, and manage sponsorship categories with premium control.
                </p>
              </div>
            </div>

            {/* <div className="grid grid-cols-2 gap-3 sm:w-auto">
              <MiniStat
                icon={<Tags className="h-4 w-4 text-rose-200" />}
                label="Listed"
                value={`${pagination.totalCategories || 0}`}
              />
              <MiniStat
                icon={<ShieldCheck className="h-4 w-4 text-rose-200" />}
                label="Active"
                value={`${categories.filter((item) => item.isActive).length}`}
              />
            </div> */}
          </div>

          <div className="mt-6 grid gap-4 xl:grid-cols-[1fr_1fr]">
            <form
              onSubmit={handleSubmit}
              className="rounded-[24px] border border-white/10 bg-white/5 p-4 sm:p-5"
            >
              <div className="grid gap-4 xl:grid-cols-[1fr_auto]">
                <div className="min-w-0">
                  <label className="mb-2 block text-sm font-medium text-white/75">
                    Category Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter sponsorship category name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-red-400/40 focus:bg-white/10"
                  />
                </div>

                <div className="flex items-end">
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl border border-red-400/30 bg-red-500/12 px-5 text-sm font-semibold text-white transition hover:bg-red-500/18 disabled:cursor-not-allowed disabled:opacity-55 xl:w-auto"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Creating...
                      </>
                    ) : (
                      <>
                        <Tags className="h-4 w-4" />
                        Create Category
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>

            <form
              onSubmit={handleSearchSubmit}
              className="rounded-[24px] border border-white/10 bg-white/5 p-4 sm:p-5"
            >
              <div className="grid gap-4 xl:grid-cols-[1fr_auto_auto]">
                <div className="min-w-0">
                  <label className="mb-2 block text-sm font-medium text-white/75">
                    Search by Name
                  </label>
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                    <input
                      type="text"
                      placeholder="Search sponsorship category"
                      value={searchInput}
                      onChange={(e) => setSearchInput(e.target.value)}
                      className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-red-400/40 focus:bg-white/10"
                    />
                  </div>
                </div>

                <div className="flex items-end">
                  <button
                    type="submit"
                    className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/15 xl:w-auto"
                  >
                    <Search className="h-4 w-4" />
                    Search
                  </button>
                </div>

                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl border border-red-400/25 bg-red-500/12 px-5 text-sm font-semibold text-white transition hover:bg-red-500/18 xl:w-auto"
                  >
                    Clear
                  </button>
                </div>
              </div>
            </form>
          </div>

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
                Sponsorship Category List
              </h3>
              <p className="mt-1 text-sm text-white/55">
                Showing 3 categories per page with backend pagination and search.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  pagination.hasPrevPage && setPage((prev) => prev - 1)
                }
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
                onClick={() =>
                  pagination.hasNextPage && setPage((prev) => prev + 1)
                }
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
                Loading sponsorship categories...
              </div>
            </div>
          ) : categories.length === 0 ? (
            <div className="flex min-h-[240px] flex-col items-center justify-center rounded-[24px] border border-dashed border-white/10 bg-white/5 text-center">
              <Tags className="h-12 w-12 text-white/25" />
              <h4 className="mt-4 text-lg font-semibold text-white/85">
                No sponsorship categories found
              </h4>
              <p className="mt-1 max-w-md text-sm text-white/45">
                Create or search categories to manage them here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {categories.map((item, index) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: index * 0.05 }}
                  className="group relative overflow-hidden rounded-[26px] border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
                >
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-red-500/10 blur-2xl" />

                  <div className="relative">
                    <div className="mb-4 flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] text-white/80 backdrop-blur-xl">
                        Category {index + 1}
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

                    <div className="mb-4 rounded-[22px] border border-white/10 bg-white/5 p-4">
                      <div className="mb-2 text-[11px] uppercase tracking-[0.16em] text-white/40">
                        Category Name
                      </div>
                      <h4 className="text-lg font-semibold text-white break-words">
                        {item.name}
                      </h4>
                    </div>

                    <div className="flex flex-wrap gap-2">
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
                        Edit
                      </button>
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

export default SponsorshipCategoriesTab