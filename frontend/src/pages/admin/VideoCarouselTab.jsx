import React, { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Clapperboard,
  UploadCloud,
  Video,
  Trash2,
  Power,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ShieldCheck,
} from "lucide-react"
import api from "../../api/api"

const VideoCarouselTab = () => {
  const fileInputRef = useRef(null)

  const [selectedFile, setSelectedFile] = useState(null)
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(false)
  const [fetchLoading, setFetchLoading] = useState(true)
  const [actionLoadingId, setActionLoadingId] = useState("")
  const [message, setMessage] = useState("")

  const fetchVideos = async () => {
    try {
      setFetchLoading(true)
      const res = await api.get("/admin/video-carousel")
      if (res.data.success) {
        setVideos(res.data.data || [])
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to fetch video carousels"
      )
    } finally {
      setFetchLoading(false)
    }
  }

  useEffect(() => {
    fetchVideos()
  }, [])

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setMessage("")
    setSelectedFile(file)
  }

  const handleUpload = async (e) => {

    e.preventDefault()
    setMessage("")
console.log(1)
    if (!selectedFile) {
      setMessage("Please select a video file first")
      return
    }

    if (videos.length >= 3) {
      setMessage("You can add only up to 3 video carousels")
      return
    }

    try {
      setLoading(true)

      const formData = new FormData()
      formData.append("video", selectedFile)

      const res = await api.post("/admin/video-carousel", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })

      if (res.data.success) {
        setMessage(res.data.message)
        setSelectedFile(null)
        if (fileInputRef.current) {
          fileInputRef.current.value = ""
        }
        fetchVideos()
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to upload video carousel"
      )
    } finally {
      setLoading(false)
    }
  }

  const handleToggleStatus = async (id) => {
    try {
      setActionLoadingId(id)
      setMessage("")
      const res = await api.patch(`/admin/video-carousel/${id}/toggle`)
      if (res.data.success) {
        setMessage(res.data.message)
        fetchVideos()
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Failed to update video carousel status"
      )
    } finally {
      setActionLoadingId("")
    }
  }

  const handleDelete = async (id) => {
    try {
      setActionLoadingId(id)
      setMessage("")
      const res = await api.delete(`/admin/video-carousel/${id}`)
      if (res.data.success) {
        setMessage(res.data.message)
        fetchVideos()
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to delete video carousel"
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

      <div className="relative space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="flex-1 rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-6"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-[20px] border border-red-400/20 bg-red-500/10">
                  <div className="absolute -inset-2 rounded-[22px] bg-red-500/10 blur-xl" />
                  <Clapperboard className="relative h-7 w-7 text-white" />
                </div>

                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-red-400/25 bg-red-500/10 px-3 py-1 text-[11px] font-medium text-rose-200">
                    <Sparkles className="h-3.5 w-3.5" />
                    Video Carousel Manager
                  </div>

                  <h2 className="mt-3 text-2xl font-semibold tracking-wide text-white">
                    Add Video Carousel
                  </h2>
                  <p className="mt-1 text-sm text-white/58">
                    Upload up to 3 carousel videos for your platform display
                    section.
                  </p>
                </div>
              </div>

              {/* <div className="grid grid-cols-2 gap-3 sm:w-auto">
                <MiniStat
                  icon={<Video className="h-4 w-4 text-rose-200" />}
                  label="Used"
                  value={`${videos.length} / 3`}
                />
                <MiniStat
                  icon={<ShieldCheck className="h-4 w-4 text-rose-200" />}
                  label="Active"
                  value={`${videos.filter((item) => item.isActive).length}`}
                />
              </div> */}
            </div>

            <form
              onSubmit={handleUpload}
              className="mt-6 rounded-[24px] border border-white/10 bg-white/5 p-4 sm:p-5"
            >
              <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
                <div>
                  <label className="mb-2 block text-sm font-medium text-white/75">
                    Select Video File
                  </label>

                  <div className="group relative overflow-hidden rounded-[22px] border border-dashed border-red-400/25 bg-white/5 p-4 transition hover:bg-white/10">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="video/mp4,video/webm,video/quicktime"
                      onChange={handleFileChange}
                      className="block w-full cursor-pointer text-sm text-white file:mr-4 file:rounded-xl file:border-0 file:bg-red-500/15 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-red-500/20"
                    />

                    <div className="mt-3 flex items-center gap-2 text-xs text-white/45">
                      <UploadCloud className="h-4 w-4" />
                      Allowed: mp4, webm, mov • Max size: 50MB
                    </div>

                    {selectedFile && (
                      <div className="mt-3 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-sm text-emerald-200">
                        Selected: {selectedFile.name}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-end">
                  <button
                    type="submit"
                    disabled={loading || videos.length >= 3}
                    className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl border border-red-400/30 bg-red-500/12 px-5 text-sm font-semibold text-white transition hover:bg-red-500/18 disabled:cursor-not-allowed disabled:opacity-55 lg:w-auto"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <UploadCloud className="h-4 w-4" />
                        Upload Video
                      </>
                    )}
                  </button>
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
                    message.toLowerCase().includes("deleted")
                      ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-200"
                      : "border-rose-400/20 bg-rose-400/10 text-rose-200"
                  }`}
                >
                  {message.toLowerCase().includes("success") ||
                  message.toLowerCase().includes("activated") ||
                  message.toLowerCase().includes("deactivated") ||
                  message.toLowerCase().includes("deleted") ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{message}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.06 }}
          className="rounded-[28px] border border-white/10 bg-white/5 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-6"
        >
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-xl font-semibold text-white">
                Uploaded Carousel Videos
              </h3>
              <p className="mt-1 text-sm text-white/55">
                Preview, activate/deactivate, or remove uploaded carousel items.
              </p>
            </div>

            <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/65">
              Total Items: <span className="font-semibold text-white">{videos.length}</span>
            </div>
          </div>

          {fetchLoading ? (
            <div className="flex min-h-[220px] items-center justify-center rounded-[24px] border border-white/10 bg-white/5">
              <div className="flex items-center gap-3 text-white/70">
                <Loader2 className="h-5 w-5 animate-spin" />
                Loading videos...
              </div>
            </div>
          ) : videos.length === 0 ? (
            <div className="flex min-h-[220px] flex-col items-center justify-center rounded-[24px] border border-dashed border-white/10 bg-white/5 text-center">
              <Video className="h-12 w-12 text-white/25" />
              <h4 className="mt-4 text-lg font-semibold text-white/85">
                No videos uploaded yet
              </h4>
              <p className="mt-1 max-w-md text-sm text-white/45">
                Upload your first carousel video to start managing your display
                section.
              </p>
            </div>
          ) : (
           <div className="grid gap-4 md:grid-cols-3 2xl:grid-cols-3">
              {videos.map((item, index) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: index * 0.05 }}
                  className="group relative overflow-hidden rounded-[26px] border border-white/10 bg-white/5 p-4 backdrop-blur-xl"
                >
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-red-500/10 blur-2xl" />

                  <div className="relative flex flex-col gap-4">
                    <div className="overflow-hidden rounded-[20px] border border-white/10 bg-black/30">
                      <video
                        src={item.videoUrl}
                        controls
                        className="h-[220px] w-full object-cover"
                      />
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-white/70">
                            Carousel Video {index + 1}
                          </span>

                          <span
                            className={`rounded-full border px-3 py-1 text-[11px] ${
                              item.isActive
                                ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-200"
                                : "border-rose-400/20 bg-rose-400/10 text-rose-200"
                            }`}
                          >
                            {item.isActive ? "Active" : "Inactive"}
                          </span>
                        </div>

                        <div className="mt-2 text-xs text-white/40 break-all">
                          {item.videoUrl}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => handleToggleStatus(item._id)}
                          disabled={actionLoadingId === item._id}
                          className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10 disabled:opacity-60"
                        >
                          {actionLoadingId === item._id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Power className="h-4 w-4" />
                          )}
                          {item.isActive ? "Make Inactive" : "Make Active"}
                        </button>

                        <button
                          onClick={() => handleDelete(item._id)}
                          disabled={actionLoadingId === item._id}
                          className="inline-flex items-center gap-2 rounded-2xl border border-red-400/25 bg-red-500/12 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-500/18 disabled:opacity-60"
                        >
                          {actionLoadingId === item._id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Trash2 className="h-4 w-4" />
                          )}
                          Delete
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

export default VideoCarouselTab