import React, { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Image as ImageIcon,
  UploadCloud,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Trash2,
} from "lucide-react"
import api from "../../api/api"

const AddPromotionImageTab = () => {
  const fileInputRef = useRef(null)

  const [selectedFile, setSelectedFile] = useState(null)
  const [preview, setPreview] = useState("")
  const [promotionImage, setPromotionImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [fetchLoading, setFetchLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)
  const [message, setMessage] = useState("")

  const fetchPromotionImage = async () => {
    try {
      setFetchLoading(true)
      const res = await api.get("/admin/promotion-image")
      if (res.data.success) {
        setPromotionImage(res.data.data || null)
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to fetch promotion image")
    } finally {
      setFetchLoading(false)
    }
  }

  useEffect(() => {
    fetchPromotionImage()
  }, [])

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setSelectedFile(file)
    setPreview(URL.createObjectURL(file))
    setMessage("")
  }

  const resetForm = () => {
    setSelectedFile(null)
    setPreview("")
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage("")

    if (promotionImage) {
      setMessage("Only one promotion image is allowed. Delete the existing one first")
      return
    }

    if (!selectedFile) {
      setMessage("Please select an image")
      return
    }

    try {
      setLoading(true)

      const formData = new FormData()
      formData.append("image", selectedFile)

      const res = await api.post("/admin/promotion-image", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })

      if (res.data.success) {
        setMessage(res.data.message)
        resetForm()
        fetchPromotionImage()
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to add promotion image")
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!promotionImage?._id) return

    try {
      setDeleting(true)
      setMessage("")

      const res = await api.delete(`/admin/promotion-image/${promotionImage._id}`)

      if (res.data.success) {
        setMessage(res.data.message)
        setPromotionImage(null)
        resetForm()
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to delete promotion image")
    } finally {
      setDeleting(false)
    }
  }

  const isSuccessMessage =
    message.toLowerCase().includes("success") ||
    message.toLowerCase().includes("added") ||
    message.toLowerCase().includes("deleted")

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
                <ImageIcon className="relative h-7 w-7 text-white" />
              </div>

              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 rounded-full border border-red-400/25 bg-red-500/10 px-3 py-1 text-[11px] font-medium text-rose-200">
                  <Sparkles className="h-3.5 w-3.5" />
                  Promotion Image Manager
                </div>

                <h2 className="mt-3 text-2xl font-semibold tracking-wide text-white">
                  Add Promotion Image
                </h2>
                <p className="mt-1 text-sm text-white/58">
                  Only one image can be stored at a time. Delete the existing image to upload a new one.
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-6 rounded-[24px] border border-white/10 bg-white/5 p-4 sm:p-5"
          >
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
              <div className="space-y-4 min-w-0">
                <div>
                  <label className="mb-2 block text-sm font-medium text-white/75">
                    Promotion Image
                  </label>

                  <div className="overflow-hidden rounded-[22px] border border-dashed border-red-400/25 bg-white/5 p-4 transition hover:bg-white/10">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/jpg,image/webp"
                      onChange={handleFileChange}
                      disabled={!!promotionImage || loading}
                      className="block w-full min-w-0 cursor-pointer text-sm text-white file:mr-3 file:mb-2 sm:file:mb-0 file:max-w-full file:truncate file:rounded-xl file:border-0 file:bg-red-500/15 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-red-500/20 disabled:cursor-not-allowed"
                    />

                    <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-white/45">
                      <UploadCloud className="h-4 w-4 shrink-0" />
                      <span className="break-words">
                        Allowed: png, jpg, jpeg, webp • Max size: 10MB
                      </span>
                    </div>

                    {promotionImage && (
                      <div className="mt-3 rounded-2xl border border-amber-400/20 bg-amber-400/10 px-3 py-2 text-sm text-amber-200">
                        One image already exists. Delete it first to upload a new one.
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="submit"
                    disabled={loading || !!promotionImage}
                    className="inline-flex h-[52px] items-center justify-center gap-2 rounded-2xl border border-red-400/30 bg-red-500/12 px-5 text-sm font-semibold text-white transition hover:bg-red-500/18 disabled:cursor-not-allowed disabled:opacity-55"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <UploadCloud className="h-4 w-4" />
                        Add Image
                      </>
                    )}
                  </button>

                  {promotionImage && (
                    <button
                      type="button"
                      onClick={handleDelete}
                      disabled={deleting}
                      className="inline-flex h-[52px] items-center justify-center gap-2 rounded-2xl border border-red-400/25 bg-red-500/15 px-5 text-sm font-semibold text-white transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-55"
                    >
                      {deleting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Deleting...
                        </>
                      ) : (
                        <>
                          <Trash2 className="h-4 w-4" />
                          Delete Image
                        </>
                      )}
                    </button>
                  )}
                </div>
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
                      className="h-[260px] w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-[260px] items-center justify-center text-center text-white/35">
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
              Stored Promotion Image
            </h3>
            <p className="mt-1 text-sm text-white/55">
              The currently stored image is shown below in full width.
            </p>
          </div>

          {fetchLoading ? (
            <div className="flex min-h-[260px] items-center justify-center rounded-[24px] border border-white/10 bg-white/5">
              <div className="flex items-center gap-3 text-white/70">
                <Loader2 className="h-5 w-5 animate-spin" />
                Loading image...
              </div>
            </div>
          ) : !promotionImage ? (
            <div className="flex min-h-[260px] flex-col items-center justify-center rounded-[24px] border border-dashed border-white/10 bg-white/5 text-center">
              <ImageIcon className="h-12 w-12 text-white/25" />
              <h4 className="mt-4 text-lg font-semibold text-white/85">
                No promotion image added
              </h4>
              <p className="mt-1 max-w-md text-sm text-white/45">
                Upload one premium image for the Promotion section.
              </p>
            </div>
          ) : (
            <div className="overflow-hidden rounded-[24px] border border-white/10 bg-white/5">
              <img
                src={promotionImage.imageUrl}
                alt="Promotion"
                className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[520px]"
              />
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default AddPromotionImageTab