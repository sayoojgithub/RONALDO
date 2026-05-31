import React, { useEffect, useMemo, useState } from "react"
import Select from "react-select"
import { motion, AnimatePresence } from "framer-motion"
import {
  PlusSquare,
  UploadCloud,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Power,
  ChevronLeft,
  ChevronRight,
  Pencil,
  X,
  Image as ImageIcon,
  Plus,
  Trash2,
} from "lucide-react"
import api from "../../api/api"

const createEmptyOpportunity = () => ({
  heading: "",
  primaryDescription: "",
  secondaryDescription: "",
  totalAmount: "",
  deliverables: [{ text: "", quantity: "" }],
})

const AddActivityTab = () => {
  const [activityOptions, setActivityOptions] = useState([])
  const [sponsorshipOptions, setSponsorshipOptions] = useState([])

  const [formData, setFormData] = useState({
    selectedActivity: null,
    name: "",
    destination: "",
    date: "",
    time: "",
    sponsorshipCategories: [],
    description: "",
    ageFrom: "",
    ageTo: "",
    footfall: "",
    audienceInput: "",
    audiences: [""],
    benefitInput: "",
    benefits: [""],
    sponsorshipOpportunities: [createEmptyOpportunity()],
  })

  const [primaryImage, setPrimaryImage] = useState(null)
  const [secondaryImage, setSecondaryImage] = useState(null)
  const [primaryPreview, setPrimaryPreview] = useState("")
  const [secondaryPreview, setSecondaryPreview] = useState("")

  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [fetchLoading, setFetchLoading] = useState(true)
  const [actionLoadingId, setActionLoadingId] = useState("")
  const [message, setMessage] = useState("")
  const [searchInput, setSearchInput] = useState("")
  const [search, setSearch] = useState("")

  const [page, setPage] = useState(1)
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false,
    totalItems: 0,
  })

  const [editModalOpen, setEditModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [editFormData, setEditFormData] = useState({
    selectedActivity: null,
    name: "",
    destination: "",
    date: "",
    time: "",
    sponsorshipCategories: [],
    description: "",
    ageFrom: "",
    ageTo: "",
    footfall: "",
    audiences: [""],
    benefits: [""],
    sponsorshipOpportunities: [createEmptyOpportunity()],
  })
  const [editPrimaryImage, setEditPrimaryImage] = useState(null)
  const [editSecondaryImage, setEditSecondaryImage] = useState(null)
  const [editPrimaryPreview, setEditPrimaryPreview] = useState("")
  const [editSecondaryPreview, setEditSecondaryPreview] = useState("")

  const selectStyles = useMemo(
    () => ({
      control: (base, state) => ({
        ...base,
        minHeight: 52,
        backgroundColor: "rgba(255,255,255,0.05)",
        borderColor: state.isFocused
          ? "rgba(248,113,113,0.45)"
          : "rgba(255,255,255,0.10)",
        boxShadow: "none",
        borderRadius: 16,
        paddingLeft: 4,
        paddingRight: 4,
        "&:hover": {
          borderColor: "rgba(248,113,113,0.35)",
        },
      }),
      menu: (base) => ({
        ...base,
        backgroundColor: "#11131A",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 16,
        overflow: "hidden",
        zIndex: 50,
      }),
      menuList: (base) => ({
        ...base,
        padding: 6,
      }),
      option: (base, state) => ({
        ...base,
        borderRadius: 12,
        backgroundColor: state.isFocused
          ? "rgba(239,68,68,0.14)"
          : state.isSelected
          ? "rgba(239,68,68,0.18)"
          : "transparent",
        color: "#fff",
        cursor: "pointer",
      }),
      singleValue: (base) => ({
        ...base,
        color: "#fff",
      }),
      multiValue: (base) => ({
        ...base,
        backgroundColor: "rgba(239,68,68,0.14)",
        border: "1px solid rgba(248,113,113,0.22)",
        borderRadius: 9999,
        padding: "2px 4px",
      }),
      multiValueLabel: (base) => ({
        ...base,
        color: "#fff",
      }),
      multiValueRemove: (base) => ({
        ...base,
        color: "#fecaca",
        borderRadius: 9999,
        ":hover": {
          backgroundColor: "rgba(239,68,68,0.18)",
          color: "#fff",
        },
      }),
      placeholder: (base) => ({
        ...base,
        color: "rgba(255,255,255,0.42)",
      }),
      input: (base) => ({
        ...base,
        color: "#fff",
      }),
      indicatorSeparator: () => ({
        display: "none",
      }),
      dropdownIndicator: (base) => ({
        ...base,
        color: "rgba(255,255,255,0.52)",
        ":hover": {
          color: "#fff",
        },
      }),
      clearIndicator: (base) => ({
        ...base,
        color: "rgba(255,255,255,0.52)",
      }),
    }),
    []
  )

  const fetchDropdownOptions = async () => {
    try {
      const [activitiesRes, sponsorshipRes] = await Promise.all([
        api.get("/admin/activity-options"),
        api.get("/admin/sponsorship-category-options"),
      ])

      if (activitiesRes.data.success) {
        setActivityOptions(
          (activitiesRes.data.data || []).map((item) => ({
            value: item._id,
            label: item.name,
          }))
        )
      }

      if (sponsorshipRes.data.success) {
        setSponsorshipOptions(
          (sponsorshipRes.data.data || []).map((item) => ({
            value: item._id,
            label: item.name,
          }))
        )
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to load select options")
    }
  }

  const fetchItems = async (currentPage = page, currentSearch = search) => {
    try {
      setFetchLoading(true)
      const res = await api.get(
        `/admin/add-activity?page=${currentPage}&search=${encodeURIComponent(
          currentSearch
        )}`
      )

      if (res.data.success) {
        setItems(res.data.data || [])
        setPagination(
          res.data.pagination || {
            currentPage: 1,
            totalPages: 1,
            hasNextPage: false,
            hasPrevPage: false,
            totalItems: 0,
          }
        )
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to fetch added activities")
    } finally {
      setFetchLoading(false)
    }
  }

  useEffect(() => {
    fetchDropdownOptions()
  }, [])

  useEffect(() => {
    fetchItems(page, search)
  }, [page, search])

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handlePrimaryImageChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setPrimaryImage(file)
    setPrimaryPreview(URL.createObjectURL(file))
    setMessage("")
  }

  const handleSecondaryImageChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setSecondaryImage(file)
    setSecondaryPreview(URL.createObjectURL(file))
    setMessage("")
  }

  const addAudience = () => {
    const value = formData.audienceInput.trim()
    if (!value) return

    setFormData((prev) => ({
      ...prev,
      audiences: [...prev.audiences, value],
      audienceInput: "",
    }))
  }

  const updateAudience = (index, value) => {
    setFormData((prev) => {
      const next = [...prev.audiences]
      next[index] = value
      return { ...prev, audiences: next }
    })
  }

  const removeAudience = (index) => {
    setFormData((prev) => {
      if (prev.audiences.length === 1) {
        return { ...prev, audiences: [""] }
      }
      const next = prev.audiences.filter((_, i) => i !== index)
      return { ...prev, audiences: next }
    })
  }

  const addBenefit = () => {
    const value = formData.benefitInput.trim()
    if (!value) return

    setFormData((prev) => ({
      ...prev,
      benefits: [...prev.benefits, value],
      benefitInput: "",
    }))
  }

  const updateBenefit = (index, value) => {
    setFormData((prev) => {
      const next = [...prev.benefits]
      next[index] = value
      return { ...prev, benefits: next }
    })
  }

  const removeBenefit = (index) => {
    setFormData((prev) => {
      if (prev.benefits.length === 1) {
        return { ...prev, benefits: [""] }
      }
      const next = prev.benefits.filter((_, i) => i !== index)
      return { ...prev, benefits: next }
    })
  }

  const addOpportunity = () => {
    setFormData((prev) => ({
      ...prev,
      sponsorshipOpportunities: [
        ...prev.sponsorshipOpportunities,
        createEmptyOpportunity(),
      ],
    }))
  }

  const updateOpportunityField = (index, field, value) => {
    setFormData((prev) => {
      const next = [...prev.sponsorshipOpportunities]
      next[index] = { ...next[index], [field]: value }
      return { ...prev, sponsorshipOpportunities: next }
    })
  }

  const removeOpportunity = (index) => {
    setFormData((prev) => {
      if (prev.sponsorshipOpportunities.length === 1) {
        return {
          ...prev,
          sponsorshipOpportunities: [createEmptyOpportunity()],
        }
      }

      const next = prev.sponsorshipOpportunities.filter((_, i) => i !== index)
      return { ...prev, sponsorshipOpportunities: next }
    })
  }

  const addDeliverable = (opportunityIndex) => {
    setFormData((prev) => {
      const next = [...prev.sponsorshipOpportunities]
      next[opportunityIndex] = {
        ...next[opportunityIndex],
        deliverables: [
          ...next[opportunityIndex].deliverables,
          { text: "", quantity: "" },
        ],
      }
      return { ...prev, sponsorshipOpportunities: next }
    })
  }

  const updateDeliverable = (opportunityIndex, deliverableIndex, field, value) => {
    setFormData((prev) => {
      const next = [...prev.sponsorshipOpportunities]
      const nextDeliverables = [...next[opportunityIndex].deliverables]
      nextDeliverables[deliverableIndex] = {
        ...nextDeliverables[deliverableIndex],
        [field]: value,
      }

      next[opportunityIndex] = {
        ...next[opportunityIndex],
        deliverables: nextDeliverables,
      }

      return { ...prev, sponsorshipOpportunities: next }
    })
  }

  const removeDeliverable = (opportunityIndex, deliverableIndex) => {
    setFormData((prev) => {
      const next = [...prev.sponsorshipOpportunities]
      const deliverables = next[opportunityIndex].deliverables

      next[opportunityIndex] = {
        ...next[opportunityIndex],
        deliverables:
          deliverables.length === 1
            ? [{ text: "", quantity: "" }]
            : deliverables.filter((_, i) => i !== deliverableIndex),
      }

      return { ...prev, sponsorshipOpportunities: next }
    })
  }

  const resetForm = () => {
    setFormData({
      selectedActivity: null,
      name: "",
      destination: "",
      date: "",
      time: "",
      sponsorshipCategories: [],
      description: "",
      ageFrom: "",
      ageTo: "",
      footfall: "",
      audienceInput: "",
      audiences: [""],
      benefitInput: "",
      benefits: [""],
      sponsorshipOpportunities: [createEmptyOpportunity()],
    })
    setPrimaryImage(null)
    setSecondaryImage(null)
    setPrimaryPreview("")
    setSecondaryPreview("")
  }

  const validatePayload = (data, isEdit = false) => {
    if (!data.selectedActivity?.value) return "Please select one activity"
    if (!data.name.trim()) return "Name is required"
    if (!data.destination.trim()) return "Destination is required"
    if (!data.date) return "Date is required"
    if (!data.time) return "Time is required"
    if (!data.description.trim()) return "Description is required"
    if (!String(data.ageFrom).trim()) return "Age from is required"
    if (!String(data.ageTo).trim()) return "Age to is required"
    if (!String(data.footfall).trim()) return "Footfall is required"

    const validAudiences = (data.audiences || []).filter((item) => item.trim())
    if (!validAudiences.length) return "At least one audience is required"

    const validBenefits = (data.benefits || []).filter((item) => item.trim())
    if (!validBenefits.length) return "At least one benefit is required"

    const validCategories = data.sponsorshipCategories || []
    if (!validCategories.length) return "Please select sponsorship categories"

    const opportunities = data.sponsorshipOpportunities || []
    if (!opportunities.length) return "At least one sponsorship opportunity is required"

    for (let i = 0; i < opportunities.length; i += 1) {
      const item = opportunities[i]
      if (!item.heading.trim()) {
        return `Opportunity ${i + 1}: heading is required`
      }
      if (!item.primaryDescription.trim()) {
        return `Opportunity ${i + 1}: primary description is required`
      }
      if (!item.secondaryDescription.trim()) {
        return `Opportunity ${i + 1}: secondary description is required`
      }
      if (!String(item.totalAmount).trim()) {
        return `Opportunity ${i + 1}: total amount is required`
      }

      const deliverables = item.deliverables || []
      if (!deliverables.length) {
        return `Opportunity ${i + 1}: at least one deliverable is required`
      }

      for (let j = 0; j < deliverables.length; j += 1) {
        const deliverable = deliverables[j]
        if (!deliverable.text.trim()) {
          return `Opportunity ${i + 1}, deliverable ${j + 1}: text is required`
        }
        if (!String(deliverable.quantity).trim()) {
          return `Opportunity ${i + 1}, deliverable ${j + 1}: quantity is required`
        }
      }
    }

    if (!isEdit) {
      if (!primaryImage) return "Primary image is required"
      if (!secondaryImage) return "Secondary image is required"
    }

    return ""
  }

  const buildPayload = (data) => ({
    activityId: data.selectedActivity.value,
    name: data.name.trim(),
    destination: data.destination.trim(),
    date: data.date,
    time: data.time,
    sponsorshipCategories: data.sponsorshipCategories.map((item) => item.value),
    description: data.description.trim(),
    ageRange: {
      from: Number(data.ageFrom),
      to: Number(data.ageTo),
    },
    footfall: Number(data.footfall),
    audiences: data.audiences.filter((item) => item.trim()).map((item) => item.trim()),
    benefits: data.benefits.filter((item) => item.trim()).map((item) => item.trim()),
    sponsorshipOpportunities: data.sponsorshipOpportunities.map((item) => ({
      heading: item.heading.trim(),
      primaryDescription: item.primaryDescription.trim(),
      secondaryDescription: item.secondaryDescription.trim(),
      totalAmount: Number(item.totalAmount),
      deliverables: item.deliverables.map((deliverable) => ({
        text: deliverable.text.trim(),
        quantity: deliverable.quantity,
      })),
    })),
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage("")

    const validationError = validatePayload(formData)
    if (validationError) {
      setMessage(validationError)
      return
    }

    try {
      setLoading(true)

      const sendData = new FormData()
      sendData.append("payload", JSON.stringify(buildPayload(formData)))
      sendData.append("primaryImage", primaryImage)
      sendData.append("secondaryImage", secondaryImage)

      const res = await api.post("/admin/add-activity", sendData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })

      if (res.data.success) {
        setMessage(res.data.message)
        resetForm()
        setPage(1)
        fetchItems(1, search)
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to create activity item")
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
    setSearchInput("")
    setSearch("")
    setPage(1)
  }

  const handleToggleStatus = async (id) => {
    try {
      setActionLoadingId(id)
      setMessage("")
      const res = await api.patch(`/admin/add-activity/${id}/toggle`)
      if (res.data.success) {
        setMessage(res.data.message)
        fetchItems(page, search)
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to update status")
    } finally {
      setActionLoadingId("")
    }
  }

  const openEditModal = (item) => {
    setEditingItem(item)
    setEditFormData({
      selectedActivity: item.activity
        ? { value: item.activity._id, label: item.activity.name }
        : null,
      name: item.name || "",
      destination: item.destination || "",
      date: item.date ? String(item.date).slice(0, 10) : "",
      time: item.time || "",
      sponsorshipCategories: (item.sponsorshipCategories || []).map((category) => ({
        value: category._id,
        label: category.name,
      })),
      description: item.description || "",
      ageFrom: item.ageRange?.from ?? "",
      ageTo: item.ageRange?.to ?? "",
      footfall: item.footfall ?? "",
      audiences: item.audiences?.length ? item.audiences : [""],
      benefits: item.benefits?.length ? item.benefits : [""],
      sponsorshipOpportunities:
        item.sponsorshipOpportunities?.length
          ? item.sponsorshipOpportunities.map((opportunity) => ({
              heading: opportunity.heading || "",
              primaryDescription: opportunity.primaryDescription || "",
              secondaryDescription: opportunity.secondaryDescription || "",
              totalAmount: opportunity.totalAmount ?? "",
              deliverables:
                opportunity.deliverables?.length
                  ? opportunity.deliverables.map((deliverable) => ({
                      text: deliverable.text || "",
                      quantity: deliverable.quantity ?? "",
                    }))
                  : [{ text: "", quantity: "" }],
            }))
          : [createEmptyOpportunity()],
    })

    setEditPrimaryImage(null)
    setEditSecondaryImage(null)
    setEditPrimaryPreview(item.primaryImage || "")
    setEditSecondaryPreview(item.secondaryImage || "")
    setEditModalOpen(true)
  }

  const closeEditModal = () => {
    setEditModalOpen(false)
    setEditingItem(null)
    setEditPrimaryImage(null)
    setEditSecondaryImage(null)
    setEditPrimaryPreview("")
    setEditSecondaryPreview("")
    setEditFormData({
      selectedActivity: null,
      name: "",
      destination: "",
      date: "",
      time: "",
      sponsorshipCategories: [],
      description: "",
      ageFrom: "",
      ageTo: "",
      footfall: "",
      audiences: [""],
      benefits: [""],
      sponsorshipOpportunities: [createEmptyOpportunity()],
    })
  }

  const handleEditChange = (e) => {
    setEditFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const updateEditAudience = (index, value) => {
    setEditFormData((prev) => {
      const next = [...prev.audiences]
      next[index] = value
      return { ...prev, audiences: next }
    })
  }

  const addEditAudience = () => {
    setEditFormData((prev) => ({
      ...prev,
      audiences: [...prev.audiences, ""],
    }))
  }

  const removeEditAudience = (index) => {
    setEditFormData((prev) => {
      if (prev.audiences.length === 1) {
        return { ...prev, audiences: [""] }
      }
      const next = prev.audiences.filter((_, i) => i !== index)
      return { ...prev, audiences: next }
    })
  }

  const updateEditBenefit = (index, value) => {
    setEditFormData((prev) => {
      const next = [...prev.benefits]
      next[index] = value
      return { ...prev, benefits: next }
    })
  }

  const addEditBenefit = () => {
    setEditFormData((prev) => ({
      ...prev,
      benefits: [...prev.benefits, ""],
    }))
  }

  const removeEditBenefit = (index) => {
    setEditFormData((prev) => {
      if (prev.benefits.length === 1) {
        return { ...prev, benefits: [""] }
      }
      const next = prev.benefits.filter((_, i) => i !== index)
      return { ...prev, benefits: next }
    })
  }

  const addEditOpportunity = () => {
    setEditFormData((prev) => ({
      ...prev,
      sponsorshipOpportunities: [
        ...prev.sponsorshipOpportunities,
        createEmptyOpportunity(),
      ],
    }))
  }

  const updateEditOpportunityField = (index, field, value) => {
    setEditFormData((prev) => {
      const next = [...prev.sponsorshipOpportunities]
      next[index] = { ...next[index], [field]: value }
      return { ...prev, sponsorshipOpportunities: next }
    })
  }

  const removeEditOpportunity = (index) => {
    setEditFormData((prev) => {
      if (prev.sponsorshipOpportunities.length === 1) {
        return {
          ...prev,
          sponsorshipOpportunities: [createEmptyOpportunity()],
        }
      }
      const next = prev.sponsorshipOpportunities.filter((_, i) => i !== index)
      return { ...prev, sponsorshipOpportunities: next }
    })
  }

  const addEditDeliverable = (opportunityIndex) => {
    setEditFormData((prev) => {
      const next = [...prev.sponsorshipOpportunities]
      next[opportunityIndex] = {
        ...next[opportunityIndex],
        deliverables: [
          ...next[opportunityIndex].deliverables,
          { text: "", quantity: "" },
        ],
      }
      return { ...prev, sponsorshipOpportunities: next }
    })
  }

  const updateEditDeliverable = (
    opportunityIndex,
    deliverableIndex,
    field,
    value
  ) => {
    setEditFormData((prev) => {
      const next = [...prev.sponsorshipOpportunities]
      const deliverables = [...next[opportunityIndex].deliverables]

      deliverables[deliverableIndex] = {
        ...deliverables[deliverableIndex],
        [field]: value,
      }

      next[opportunityIndex] = {
        ...next[opportunityIndex],
        deliverables,
      }

      return { ...prev, sponsorshipOpportunities: next }
    })
  }

  const removeEditDeliverable = (opportunityIndex, deliverableIndex) => {
    setEditFormData((prev) => {
      const next = [...prev.sponsorshipOpportunities]
      const deliverables = next[opportunityIndex].deliverables

      next[opportunityIndex] = {
        ...next[opportunityIndex],
        deliverables:
          deliverables.length === 1
            ? [{ text: "", quantity: "" }]
            : deliverables.filter((_, i) => i !== deliverableIndex),
      }

      return { ...prev, sponsorshipOpportunities: next }
    })
  }

  const handleEditPrimaryImageChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setEditPrimaryImage(file)
    setEditPrimaryPreview(URL.createObjectURL(file))
  }

  const handleEditSecondaryImageChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setEditSecondaryImage(file)
    setEditSecondaryPreview(URL.createObjectURL(file))
  }

  const handleUpdateItem = async () => {
    if (!editingItem?._id) return

    const validationError = validatePayload(editFormData, true)
    if (validationError) {
      setMessage(validationError)
      return
    }

    try {
      setActionLoadingId(editingItem._id)
      setMessage("")

      const sendData = new FormData()
      sendData.append("payload", JSON.stringify(buildPayload(editFormData)))

      if (editPrimaryImage) {
        sendData.append("primaryImage", editPrimaryImage)
      }
      if (editSecondaryImage) {
        sendData.append("secondaryImage", editSecondaryImage)
      }

      const res = await api.put(`/admin/add-activity/${editingItem._id}`, sendData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })

      if (res.data.success) {
        setMessage(res.data.message)
        closeEditModal()
        fetchItems(page, search)
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to update activity item")
    } finally {
      setActionLoadingId("")
    }
  }

  const successMessage =
    message.toLowerCase().includes("success") ||
    message.toLowerCase().includes("created") ||
    message.toLowerCase().includes("updated") ||
    message.toLowerCase().includes("activated") ||
    message.toLowerCase().includes("deactivated")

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
              className="relative max-h-[90vh] w-full max-w-6xl overflow-hidden rounded-[30px] border border-white/10 bg-[#0f1016]/95 shadow-[0_30px_120px_rgba(0,0,0,0.45)]"
            >
              <div className="absolute -top-10 right-0 h-40 w-40 rounded-full bg-red-500/12 blur-3xl" />

              <div className="premium-scroll relative max-h-[90vh] overflow-y-auto p-5 sm:p-6">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-red-400/25 bg-red-500/10 px-3 py-1 text-[11px] font-medium text-rose-200">
                      <Pencil className="h-3.5 w-3.5" />
                      Edit Added Activity
                    </div>
                    <h3 className="mt-3 text-2xl font-semibold text-white">
                      Update Activity Item
                    </h3>
                    <p className="mt-1 text-sm text-white/55">
                      Edit premium activity details, images, sponsorships, audiences,
                      benefits, and nested opportunities.
                    </p>
                  </div>

                  <button
                    onClick={closeEditModal}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="grid gap-5">
                  <div className="grid gap-5 lg:grid-cols-2">
                    <div>
                      <FieldLabel label="Select Activity" />
                      <Select
                        value={editFormData.selectedActivity}
                        onChange={(value) =>
                          setEditFormData((prev) => ({
                            ...prev,
                            selectedActivity: value,
                          }))
                        }
                        options={activityOptions}
                        placeholder="Select one activity"
                        styles={selectStyles}
                      />
                    </div>

                    <Field
                      label="Name"
                      name="name"
                      value={editFormData.name}
                      onChange={handleEditChange}
                      placeholder="Enter activity display name"
                    />
                    <Field
                      label="Destination"
                      name="destination"
                      value={editFormData.destination}
                      onChange={handleEditChange}
                      placeholder="Enter destination"
                    />

                    <Field
                      label="Date"
                      name="date"
                      type="date"
                      value={editFormData.date}
                      onChange={handleEditChange}
                    />
                    <Field
                      label="Time"
                      name="time"
                      type="time"
                      value={editFormData.time}
                      onChange={handleEditChange}
                    />

                    <div className="lg:col-span-2">
                      <FieldLabel label="Sponsorship Categories" />
                      <Select
                        isMulti
                        value={editFormData.sponsorshipCategories}
                        onChange={(value) =>
                          setEditFormData((prev) => ({
                            ...prev,
                            sponsorshipCategories: value || [],
                          }))
                        }
                        options={sponsorshipOptions}
                        placeholder="Select sponsorship categories"
                        styles={selectStyles}
                      />
                    </div>

                    <TextAreaField
                      label="Description"
                      name="description"
                      value={editFormData.description}
                      onChange={handleEditChange}
                      placeholder="Enter description"
                    />

                    <div className="grid gap-4 sm:grid-cols-3 lg:col-span-1">
                      <Field
                        label="Age From"
                        name="ageFrom"
                        type="number"
                        value={editFormData.ageFrom}
                        onChange={handleEditChange}
                        placeholder="From"
                      />
                      <Field
                        label="Age To"
                        name="ageTo"
                        type="number"
                        value={editFormData.ageTo}
                        onChange={handleEditChange}
                        placeholder="To"
                      />
                      <Field
                        label="Footfall"
                        name="footfall"
                        type="number"
                        value={editFormData.footfall}
                        onChange={handleEditChange}
                        placeholder="Enter footfall"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 lg:grid-cols-2">
                    <ImageUploadCard
                      label="Primary Image"
                      preview={editPrimaryPreview}
                      onChange={handleEditPrimaryImageChange}
                    />
                    <ImageUploadCard
                      label="Secondary Image"
                      preview={editSecondaryPreview}
                      onChange={handleEditSecondaryImageChange}
                    />
                  </div>

                  <DynamicSimpleList
                    title="Audiences"
                    items={editFormData.audiences}
                    onAdd={addEditAudience}
                    onChange={updateEditAudience}
                    onRemove={removeEditAudience}
                    placeholder="Enter audience"
                  />

                  <DynamicSimpleList
                    title="Benefits"
                    items={editFormData.benefits}
                    onAdd={addEditBenefit}
                    onChange={updateEditBenefit}
                    onRemove={removeEditBenefit}
                    placeholder="Enter benefit"
                  />

                  <DynamicOpportunityEditor
                    title="Sponsorship Opportunities"
                    opportunities={editFormData.sponsorshipOpportunities}
                    onAddOpportunity={addEditOpportunity}
                    onUpdateField={updateEditOpportunityField}
                    onRemoveOpportunity={removeEditOpportunity}
                    onAddDeliverable={addEditDeliverable}
                    onUpdateDeliverable={updateEditDeliverable}
                    onRemoveDeliverable={removeEditDeliverable}
                  />

                  <button
                    onClick={handleUpdateItem}
                    disabled={actionLoadingId === editingItem?._id}
                    className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl border border-red-400/30 bg-red-500/12 px-5 text-sm font-semibold text-white transition hover:bg-red-500/18 disabled:cursor-not-allowed disabled:opacity-55"
                  >
                    {actionLoadingId === editingItem?._id ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Updating...
                      </>
                    ) : (
                      <>
                        <Pencil className="h-4 w-4" />
                        Update Activity Item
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
                <PlusSquare className="relative h-7 w-7 text-white" />
              </div>

              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 rounded-full border border-red-400/25 bg-red-500/10 px-3 py-1 text-[11px] font-medium text-rose-200">
                  <Sparkles className="h-3.5 w-3.5" />
                  Added Activity Manager
                </div>

                <h2 className="mt-3 text-2xl font-semibold tracking-wide text-white">
                  Add Activity
                </h2>
                <p className="mt-1 text-sm text-white/58">
                  Create premium event-style activity cards with nested audiences,
                  benefits, categories, and sponsorship opportunities.
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-6 space-y-5 rounded-[24px] border border-white/10 bg-white/5 p-4 sm:p-5"
          >
            <div className="grid gap-5 lg:grid-cols-2">
              <div>
                <FieldLabel label="Select Activity" />
                <Select
                  value={formData.selectedActivity}
                  onChange={(value) =>
                    setFormData((prev) => ({
                      ...prev,
                      selectedActivity: value,
                    }))
                  }
                  options={activityOptions}
                  placeholder="Select one activity"
                  styles={selectStyles}
                />
              </div>

              <Field
                label="Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter activity display name"
              />
              <Field
                label="Destination"
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                placeholder="Enter destination"
              />
              <Field
                label="Date"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
              />
              <Field
                label="Time"
                name="time"
                type="time"
                value={formData.time}
                onChange={handleChange}
              />

              <div className="lg:col-span-2">
                <FieldLabel label="Sponsorship Categories" />
                <Select
                  isMulti
                  value={formData.sponsorshipCategories}
                  onChange={(value) =>
                    setFormData((prev) => ({
                      ...prev,
                      sponsorshipCategories: value || [],
                    }))
                  }
                  options={sponsorshipOptions}
                  placeholder="Select sponsorship categories"
                  styles={selectStyles}
                />
              </div>

              <TextAreaField
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter description"
              />

              <div className="grid gap-4 sm:grid-cols-3 lg:col-span-1">
                <Field
                  label="Age From"
                  name="ageFrom"
                  type="number"
                  value={formData.ageFrom}
                  onChange={handleChange}
                  placeholder="From"
                />
                <Field
                  label="Age To"
                  name="ageTo"
                  type="number"
                  value={formData.ageTo}
                  onChange={handleChange}
                  placeholder="To"
                />
                <Field
                  label="Footfall"
                  name="footfall"
                  type="number"
                  value={formData.footfall}
                  onChange={handleChange}
                  placeholder="Enter footfall"
                />
              </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              <ImageUploadCard
                label="Primary Image"
                preview={primaryPreview}
                onChange={handlePrimaryImageChange}
              />
              <ImageUploadCard
                label="Secondary Image"
                preview={secondaryPreview}
                onChange={handleSecondaryImageChange}
              />
            </div>

            <AddableListSection
              title="Audiences"
              inputValue={formData.audienceInput}
              onInputChange={(value) =>
                setFormData((prev) => ({ ...prev, audienceInput: value }))
              }
              onAdd={addAudience}
              items={formData.audiences}
              onItemChange={updateAudience}
              onItemRemove={removeAudience}
              placeholder="Type audience and add"
            />

            <AddableListSection
              title="Benefits"
              inputValue={formData.benefitInput}
              onInputChange={(value) =>
                setFormData((prev) => ({ ...prev, benefitInput: value }))
              }
              onAdd={addBenefit}
              items={formData.benefits}
              onItemChange={updateBenefit}
              onItemRemove={removeBenefit}
              placeholder="Type benefit and add"
            />

            <DynamicOpportunityEditor
              title="Sponsorship Opportunities"
              opportunities={formData.sponsorshipOpportunities}
              onAddOpportunity={addOpportunity}
              onUpdateField={updateOpportunityField}
              onRemoveOpportunity={removeOpportunity}
              onAddDeliverable={addDeliverable}
              onUpdateDeliverable={updateDeliverable}
              onRemoveDeliverable={removeDeliverable}
            />

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-2xl border border-red-400/30 bg-red-500/12 px-5 text-sm font-semibold text-white transition hover:bg-red-500/18 disabled:cursor-not-allowed disabled:opacity-55 md:w-auto"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <UploadCloud className="h-4 w-4" />
                    Create Activity Item
                  </>
                )}
              </button>
            </div>
          </form>

          <AnimatePresence>
            {message && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className={`mt-4 flex items-start gap-3 rounded-[22px] border px-4 py-3 text-sm ${
                  successMessage
                    ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-200"
                    : "border-rose-400/20 bg-rose-400/10 text-rose-200"
                }`}
              >
                {successMessage ? (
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
          <form
            onSubmit={handleSearchSubmit}
            className="mb-5 rounded-[24px] border border-white/10 bg-white/5 p-4"
          >
            <div className="flex flex-col gap-3 xl:flex-row xl:items-end">
              <div className="min-w-0 flex-1">
                <FieldLabel label="Search by Name or Destination" />
                <input
                  type="text"
                  placeholder="Search added activity"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-red-400/40 focus:bg-white/10"
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex h-[52px] items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  Search
                </button>

                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="inline-flex h-[52px] items-center justify-center gap-2 rounded-2xl border border-red-400/25 bg-red-500/12 px-5 text-sm font-semibold text-white transition hover:bg-red-500/18"
                >
                  Clear
                </button>
              </div>
            </div>
          </form>

          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-xl font-semibold text-white">
                Added Activity List
              </h3>
              <p className="mt-1 text-sm text-white/55">
                Create, edit, and toggle premium added activity items with nested
                details.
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
                Loading added activities...
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="flex min-h-[240px] flex-col items-center justify-center rounded-[24px] border border-dashed border-white/10 bg-white/5 text-center">
              <PlusSquare className="h-12 w-12 text-white/25" />
              <h4 className="mt-4 text-lg font-semibold text-white/85">
                No added activities found
              </h4>
              <p className="mt-1 max-w-md text-sm text-white/45">
                Create your first premium activity item to manage it here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              {items.map((item, index) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: index * 0.05 }}
                  className="group relative overflow-hidden rounded-[26px] border border-white/10 bg-white/5 p-4 backdrop-blur-xl"
                >
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-red-500/10 blur-2xl" />

                  <div className="relative space-y-4">
                    <div className="grid gap-4 md:grid-cols-[220px_minmax(0,1fr)]">
                      <div className="overflow-hidden rounded-[20px] border border-white/10 bg-black/30">
                        <img
                          src={item.primaryImage}
                          alt={item.name}
                          className="h-[220px] w-full object-cover"
                        />
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] text-white/80">
                            Item {index + 1}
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

                          {item.activity?.name && (
                            <span className="rounded-full border border-red-400/25 bg-red-500/12 px-3 py-1 text-[11px] text-rose-200">
                              {item.activity.name}
                            </span>
                          )}
                        </div>

                        <h4 className="mt-3 text-xl font-semibold text-white break-words">
                          {item.name}
                        </h4>

                        <div className="mt-2 text-sm text-white/60 break-words">
                          {item.destination}
                        </div>

                        <div className="mt-3 grid gap-2 sm:grid-cols-2">
                          <SmallInfo label="Date" value={formatDate(item.date)} />
                          <SmallInfo label="Time" value={item.time || "N/A"} />
                          <SmallInfo
                            label="Age"
                            value={`${item.ageRange?.from ?? "-"} - ${item.ageRange?.to ?? "-"}`}
                          />
                          <SmallInfo
                            label="Footfall"
                            value={item.footfall?.toString() || "0"}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
                      <div className="mb-2 text-[11px] uppercase tracking-[0.16em] text-white/40">
                        Description
                      </div>
                      <p className="text-sm leading-6 text-white/68">
                        {item.description}
                      </p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">
                      <ChipList
                        title="Sponsorships"
                        items={item.sponsorshipCategories?.map((i) => i.name) || []}
                      />
                      <ChipList title="Audiences" items={item.audiences || []} />
                      <ChipList title="Benefits" items={item.benefits || []} />
                    </div>

                    <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
                      <div className="mb-3 text-[11px] uppercase tracking-[0.16em] text-white/40">
                        Sponsorship Opportunities
                      </div>

                      <div className="space-y-3">
                        {(item.sponsorshipOpportunities || []).map((opportunity, oppIndex) => (
                          <div
                            key={`${item._id}-opp-${oppIndex}`}
                            className="rounded-[18px] border border-white/10 bg-white/5 p-4"
                          >
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-full border border-red-400/25 bg-red-500/12 px-3 py-1 text-[11px] text-rose-200">
                                Opportunity {oppIndex + 1}
                              </span>
                              <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] text-white/80">
                                ₹ {opportunity.totalAmount}
                              </span>
                            </div>

                            <h5 className="mt-3 text-base font-semibold text-white">
                              {opportunity.heading}
                            </h5>

                            <p className="mt-2 text-sm text-white/68">
                              {opportunity.primaryDescription}
                            </p>

                            <p className="mt-2 text-sm text-white/48">
                              {opportunity.secondaryDescription}
                            </p>

                            <div className="mt-3 flex flex-wrap gap-2">
                              {(opportunity.deliverables || []).map((deliverable, dIndex) => (
                                <span
                                  key={`${item._id}-opp-${oppIndex}-del-${dIndex}`}
                                  className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] text-white/78"
                                >
                                  {deliverable.text} - {deliverable.quantity}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => handleToggleStatus(item._id)}
                        disabled={actionLoadingId === item._id}
                        className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/15 disabled:opacity-60"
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
                        className="inline-flex items-center gap-2 rounded-2xl border border-red-400/25 bg-red-500/15 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-500/20 disabled:opacity-60"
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

      <style>{`
        .premium-scroll {
          scrollbar-width: thin;
          scrollbar-color: rgba(248,113,113,0.42) rgba(255,255,255,0.06);
        }

        .premium-scroll::-webkit-scrollbar {
          width: 10px;
        }

        .premium-scroll::-webkit-scrollbar-track {
          background: rgba(255,255,255,0.04);
          border-radius: 999px;
        }

        .premium-scroll::-webkit-scrollbar-thumb {
          background: linear-gradient(
            180deg,
            rgba(248,113,113,0.55),
            rgba(244,63,94,0.42)
          );
          border-radius: 999px;
          border: 2px solid rgba(15,16,22,0.9);
        }

        .premium-scroll::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(
            180deg,
            rgba(251,113,133,0.72),
            rgba(239,68,68,0.56)
          );
        }
      `}</style>
    </div>
  )
}

const formatDate = (value) => {
  if (!value) return "N/A"
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return "N/A"
  return date.toLocaleDateString("en-GB")
}

const FieldLabel = ({ label }) => (
  <label className="mb-2 block text-sm font-medium text-white/75">{label}</label>
)

const Field = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
}) => (
  <div>
    <FieldLabel label={label} />
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-red-400/40 focus:bg-white/10"
    />
  </div>
)

const TextAreaField = ({ label, name, value, onChange, placeholder }) => (
  <div className="lg:col-span-2">
    <FieldLabel label={label} />
    <textarea
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={5}
      className="w-full resize-none rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-red-400/40 focus:bg-white/10"
    />
  </div>
)

const ImageUploadCard = ({ label, preview, onChange }) => (
  <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
    <FieldLabel label={label} />
    <div className="overflow-hidden rounded-[22px] border border-dashed border-red-400/25 bg-white/5 p-4 transition hover:bg-white/10">
      <input
        type="file"
        accept="image/png,image/jpeg,image/jpg,image/webp"
        onChange={onChange}
        className="block w-full min-w-0 cursor-pointer text-sm text-white file:mr-3 file:mb-2 sm:file:mb-0 file:max-w-full file:truncate file:rounded-xl file:border-0 file:bg-red-500/15 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-red-500/20"
      />

      <div className="mt-3 text-xs text-white/45">
        Allowed: png, jpg, jpeg, webp • Max size: 10MB
      </div>

      <div className="mt-4 overflow-hidden rounded-[20px] border border-white/10 bg-white/5">
        {preview ? (
          <img src={preview} alt={label} className="h-[240px] w-full object-cover" />
        ) : (
          <div className="flex h-[240px] items-center justify-center text-center text-white/35">
            <div>
              <ImageIcon className="mx-auto h-10 w-10" />
              <p className="mt-3 text-sm">Preview will appear here</p>
            </div>
          </div>
        )}
      </div>
    </div>
  </div>
)

const AddableListSection = ({
  title,
  inputValue,
  onInputChange,
  onAdd,
  items,
  onItemChange,
  onItemRemove,
  placeholder,
}) => (
  <div className="rounded-[24px] border border-white/10 bg-white/5 p-4 sm:p-5">
    <div className="mb-4 flex items-center justify-between gap-4">
      <div>
        <h4 className="text-lg font-semibold text-white">{title}</h4>
        <p className="mt-1 text-sm text-white/50">
          Add, edit, and remove as many {title.toLowerCase()} as needed.
        </p>
      </div>
    </div>

    <div className="grid gap-4 xl:grid-cols-[1fr_auto]">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => onInputChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-red-400/40 focus:bg-white/10"
      />

      <button
        type="button"
        onClick={onAdd}
        className="inline-flex h-[52px] items-center justify-center gap-2 rounded-2xl border border-red-400/25 bg-red-500/12 px-5 text-sm font-semibold text-white transition hover:bg-red-500/18"
      >
        <Plus className="h-4 w-4" />
        Add
      </button>
    </div>

    <div className="mt-4 space-y-3">
      {items.map((item, index) => (
        <div
          key={`${title}-${index}`}
          className="rounded-[20px] border border-white/10 bg-white/5 p-3"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={item}
              onChange={(e) => onItemChange(index, e.target.value)}
              placeholder={placeholder}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-red-400/40 focus:bg-white/10"
            />

            <button
              type="button"
              onClick={() => onItemRemove(index)}
              className="inline-flex h-[48px] items-center justify-center gap-2 rounded-2xl border border-rose-400/25 bg-rose-500/12 px-4 text-sm font-semibold text-white transition hover:bg-rose-500/18"
            >
              <Trash2 className="h-4 w-4" />
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
)

const DynamicSimpleList = ({
  title,
  items,
  onAdd,
  onChange,
  onRemove,
  placeholder,
}) => (
  <div className="rounded-[24px] border border-white/10 bg-white/5 p-4 sm:p-5">
    <div className="mb-4 flex items-center justify-between gap-4">
      <div>
        <h4 className="text-lg font-semibold text-white">{title}</h4>
        <p className="mt-1 text-sm text-white/50">
          Edit and remove repeated items with premium controls.
        </p>
      </div>

      <button
        type="button"
        onClick={onAdd}
        className="inline-flex h-[44px] items-center justify-center gap-2 rounded-2xl border border-red-400/25 bg-red-500/12 px-4 text-sm font-semibold text-white transition hover:bg-red-500/18"
      >
        <Plus className="h-4 w-4" />
        Add More
      </button>
    </div>

    <div className="space-y-3">
      {items.map((item, index) => (
        <div
          key={`${title}-edit-${index}`}
          className="rounded-[20px] border border-white/10 bg-white/5 p-3"
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={item}
              onChange={(e) => onChange(index, e.target.value)}
              placeholder={placeholder}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-red-400/40 focus:bg-white/10"
            />

            <button
              type="button"
              onClick={() => onRemove(index)}
              className="inline-flex h-[48px] items-center justify-center gap-2 rounded-2xl border border-rose-400/25 bg-rose-500/12 px-4 text-sm font-semibold text-white transition hover:bg-rose-500/18"
            >
              <Trash2 className="h-4 w-4" />
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
)

const DynamicOpportunityEditor = ({
  title,
  opportunities,
  onAddOpportunity,
  onUpdateField,
  onRemoveOpportunity,
  onAddDeliverable,
  onUpdateDeliverable,
  onRemoveDeliverable,
}) => (
  <div className="rounded-[24px] border border-white/10 bg-white/5 p-4 sm:p-5">
    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h4 className="text-lg font-semibold text-white">{title}</h4>
        <p className="mt-1 text-sm text-white/50">
          Add, edit, and remove multiple sponsorship opportunities with deliverables and amount.
        </p>
      </div>

      <button
        type="button"
        onClick={onAddOpportunity}
        className="inline-flex h-[44px] items-center justify-center gap-2 rounded-2xl border border-red-400/25 bg-red-500/12 px-4 text-sm font-semibold text-white transition hover:bg-red-500/18"
      >
        <Plus className="h-4 w-4" />
        Add Opportunity
      </button>
    </div>

    <div className="space-y-4">
      {opportunities.map((opportunity, opportunityIndex) => (
        <div
          key={`opportunity-${opportunityIndex}`}
          className="rounded-[24px] border border-white/10 bg-white/5 p-4"
        >
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-red-400/25 bg-red-500/12 px-3 py-1 text-[11px] text-rose-200">
                Opportunity {opportunityIndex + 1}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onRemoveOpportunity(opportunityIndex)}
              className="inline-flex h-[42px] items-center justify-center gap-2 rounded-2xl border border-rose-400/25 bg-rose-500/12 px-4 text-sm font-semibold text-white transition hover:bg-rose-500/18"
            >
              <Trash2 className="h-4 w-4" />
              Remove Opportunity
            </button>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <Field
              label="Heading"
              name="heading"
              value={opportunity.heading}
              onChange={(e) =>
                onUpdateField(opportunityIndex, "heading", e.target.value)
              }
              placeholder="Enter heading"
            />

            <Field
              label="Total Amount"
              type="number"
              name="totalAmount"
              value={opportunity.totalAmount}
              onChange={(e) =>
                onUpdateField(opportunityIndex, "totalAmount", e.target.value)
              }
              placeholder="Enter total amount"
            />

            <div className="lg:col-span-2">
              <TextAreaFieldInner
                label="Primary Description"
                value={opportunity.primaryDescription}
                onChange={(e) =>
                  onUpdateField(
                    opportunityIndex,
                    "primaryDescription",
                    e.target.value
                  )
                }
                placeholder="Enter primary description"
              />
            </div>

            <div className="lg:col-span-2">
              <TextAreaFieldInner
                label="Secondary Description"
                value={opportunity.secondaryDescription}
                onChange={(e) =>
                  onUpdateField(
                    opportunityIndex,
                    "secondaryDescription",
                    e.target.value
                  )
                }
                placeholder="Enter secondary description"
              />
            </div>
          </div>

          <div className="mt-5 rounded-[22px] border border-white/10 bg-white/5 p-4">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h5 className="text-base font-semibold text-white">
                  Deliverables
                </h5>
                <p className="mt-1 text-sm text-white/50">
                  Add, edit, and remove multiple deliverables with quantity.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onAddDeliverable(opportunityIndex)}
                className="inline-flex h-[42px] items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-4 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                <Plus className="h-4 w-4" />
                Add Deliverable
              </button>
            </div>

            <div className="space-y-3">
              {opportunity.deliverables.map((deliverable, deliverableIndex) => (
                <div
                  key={`opp-${opportunityIndex}-deliverable-${deliverableIndex}`}
                  className="rounded-[20px] border border-white/10 bg-white/5 p-3"
                >
                  <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_180px_auto]">
                    <input
                      type="text"
                      value={deliverable.text}
                      onChange={(e) =>
                        onUpdateDeliverable(
                          opportunityIndex,
                          deliverableIndex,
                          "text",
                          e.target.value
                        )
                      }
                      placeholder="Deliverable text"
                      className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-red-400/40 focus:bg-white/10"
                    />

                    <input
                      type="number"
                      value={deliverable.quantity}
                      onChange={(e) =>
                        onUpdateDeliverable(
                          opportunityIndex,
                          deliverableIndex,
                          "quantity",
                          e.target.value
                        )
                      }
                      placeholder="Quantity"
                      className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-red-400/40 focus:bg-white/10"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        onRemoveDeliverable(opportunityIndex, deliverableIndex)
                      }
                      className="inline-flex h-[48px] items-center justify-center gap-2 rounded-2xl border border-rose-400/25 bg-rose-500/12 px-4 text-sm font-semibold text-white transition hover:bg-rose-500/18"
                    >
                      <Trash2 className="h-4 w-4" />
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
)

const TextAreaFieldInner = ({ label, value, onChange, placeholder }) => (
  <div>
    <FieldLabel label={label} />
    <textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={4}
      className="w-full resize-none rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-red-400/40 focus:bg-white/10"
    />
  </div>
)

const SmallInfo = ({ label, value }) => (
  <div className="rounded-[18px] border border-white/10 bg-white/5 px-3 py-2">
    <div className="text-[10px] uppercase tracking-[0.16em] text-white/38">
      {label}
    </div>
    <div className="mt-1 text-sm font-medium text-white">{value}</div>
  </div>
)

const ChipList = ({ title, items }) => (
  <div className="rounded-[22px] border border-white/10 bg-white/5 p-4">
    <div className="mb-3 text-[11px] uppercase tracking-[0.16em] text-white/40">
      {title}
    </div>

    <div className="flex flex-wrap gap-2">
      {items.length ? (
        items.map((item, index) => (
          <span
            key={`${title}-${index}`}
            className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] text-white/78"
          >
            {item}
          </span>
        ))
      ) : (
        <span className="text-sm text-white/40">No items</span>
      )}
    </div>
  </div>
)

export default AddActivityTab