import VideoCarousel from "../Models/VideoCarousel.js"
import Activity from "../Models/Activity.js"
import AddActivity from "../Models/AddActivity.js"
import Reel from "../Models/Reel.js"
import Review from "../Models/Review.js"
import AboutUsImage from "../Models/AboutUsImage.js"
import PromotionImage from "../Models/PromotionImage.js"

import QuestionAnswer from "../Models/QuestionAnswer.js"
import Schedule from "../Models/Schedule.js"
import InquiryLead from "../Models/InquiryLead.js"
import SubmitInquiryLead from "../Models/SubmitInquiryLead.js"
import WhatsappInquiryLead from "../Models/WhatsappInquiryLead.js"
import SlotBookingInquiryLead from "../Models/SlotBookingInquiryLead.js"
import { sendInquiryActionMail } from "../utils/mailer.js"
export const getPublicHomeData = async (req, res) => {
  try {
    const [
      videos,
      activities,
      addedActivities,
      reels,
      reviews,
      aboutUsImage,
      promotionImage,
    ] = await Promise.all([
      VideoCarousel.find({ isActive: true }).sort({ createdAt: -1 }),
      Activity.find({ isActive: true }).sort({ createdAt: -1 }),
      AddActivity.find({ isActive: true })
        .select("name primaryImage activity")
        .populate("activity", "name backgroundImage")
        .sort({ createdAt: -1 }),
      Reel.find({ isActive: true }).sort({ createdAt: -1 }),
      Review.find({ isActive: true }).sort({ createdAt: -1 }),
      AboutUsImage.findOne().sort({ createdAt: -1 }),
      PromotionImage.findOne().sort({ createdAt: -1 }),
    ])

    const groupedActivities = activities.map((activity) => {
      const relatedItems = addedActivities.filter(
        (item) => String(item.activity?._id) === String(activity._id)
      )

      return {
        _id: activity._id,
        name: activity.name,
        backgroundImage: activity.backgroundImage,
        items: relatedItems,
      }
    })

    return res.status(200).json({
      success: true,
      message: "Public home data fetched successfully",
      data: {
        videos,
        activities,
        groupedActivities,
        reels,
        reviews,
        aboutUsImage: aboutUsImage || null,
        promotionImage: promotionImage || null,
      },
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch public home data",
      error: error.message,
    })
  }
}

export const getPublicCompleteDetail = async (req, res) => {
  console.log("haii")
  try {
    const { id } = req.params

    const item = await AddActivity.findOne({
      _id: id,
      isActive: true,
    })
      .populate("activity", "name backgroundImage")
      .populate("sponsorshipCategories", "name")

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Activity detail not found",
      })
    }
    console.log(item)

    return res.status(200).json({
      success: true,
      message: "Activity detail fetched successfully",
      data: item,
    })
    
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch activity detail",
      error: error.message,
    })
  }
}



const CURRENT_YEAR = new Date().getFullYear()

const validateInquiryActionPayload = (body = {}) => {
  const {
    contactName,
    contactEmail,
    contactPhone,
    brandName,
    businessType,
    targetAudienceType,
    audienceGroups = [],
    goals = [],
    preferredActivities = [],
    preferredDestinations = [],
  } = body

  if (!contactName || !contactName.trim()) return "Contact name is required"
  if (!contactEmail || !contactEmail.trim()) return "Contact email is required"
  if (!contactPhone || !contactPhone.trim()) return "Contact phone is required"
  if (!brandName || !brandName.trim()) return "Brand name is required"
  if (!businessType || !businessType.trim()) return "Business type is required"

  if (!targetAudienceType || !targetAudienceType.trim()) {
    return "Target audience is required"
  }

  if (!Array.isArray(audienceGroups)) return "Audience groups must be an array"
  if (!Array.isArray(goals)) return "Goals must be an array"

  if (!Array.isArray(preferredActivities)) {
    return "Preferred activities must be an array"
  }

  if (!Array.isArray(preferredDestinations)) {
    return "Preferred destinations must be an array"
  }

  if (!audienceGroups.length) return "Select at least one audience group"
  if (!goals.length) return "Select at least one goal"
  if (!preferredActivities.length) return "Select at least one preferred activity"

  return ""
}

const buildCommonInquiryActionPayload = (body = {}) => {
  return {
    contactName: body.contactName.trim(),
    contactEmail: body.contactEmail.trim().toLowerCase(),
    contactPhone: body.contactPhone.trim(),

    brandName: body.brandName.trim(),
    businessType: body.businessType.trim(),
    targetAudienceType: body.targetAudienceType.trim(),

    audienceGroups: body.audienceGroups || [],
    goals: body.goals || [],
    brandStage: body.brandStage?.trim?.() || "",
    budgetRange: body.budgetRange?.trim?.() || "",
    preferredActivities: body.preferredActivities || [],
    preferredDestinations: body.preferredDestinations || [],
  }
}

export const getPublicInquiryMeta = async (req, res) => {
  try {
    const [reviews, questionAnswers, schedules] = await Promise.all([
      Review.find({ isActive: true }).sort({ createdAt: -1 }).limit(6),
      QuestionAnswer.find({ isActive: true }).sort({ createdAt: -1 }),
      Schedule.find({ year: CURRENT_YEAR }).sort({ monthNumber: 1 }),
    ])

    return res.status(200).json({
      success: true,
      message: "Inquiry page data fetched successfully",
      data: {
        reviews,
        questionAnswers,
        schedules,
      },
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch inquiry page data",
      error: error.message,
    })
  }
}

export const createInquiryLead = async (req, res) => {
  try {
    const {
      brandName,
      businessType,
      targetAudienceType,
      audienceGroups = [],
      goals = [],
      brandStage = "",
      budgetRange = "",
      preferredActivities = [],
      preferredDestinations = [],
      bookingMonthNumber = null,
      bookingMonthLabel = "",
      bookingDate = null,
      skippedBooking = false,
    } = req.body || {}

    if (!brandName || !brandName.trim()) {
      return res.status(400).json({
        success: false,
        message: "Brand name is required",
      })
    }

    if (!businessType || !businessType.trim()) {
      return res.status(400).json({
        success: false,
        message: "Business type is required",
      })
    }

    if (!targetAudienceType || !targetAudienceType.trim()) {
      return res.status(400).json({
        success: false,
        message: "Target audience is required",
      })
    }

    if (!Array.isArray(audienceGroups)) {
      return res.status(400).json({
        success: false,
        message: "Audience groups must be an array",
      })
    }

    if (!Array.isArray(goals)) {
      return res.status(400).json({
        success: false,
        message: "Goals must be an array",
      })
    }

    if (!Array.isArray(preferredActivities)) {
      return res.status(400).json({
        success: false,
        message: "Preferred activities must be an array",
      })
    }

    if (!Array.isArray(preferredDestinations)) {
      return res.status(400).json({
        success: false,
        message: "Preferred destinations must be an array",
      })
    }

    if (!skippedBooking && bookingMonthNumber && bookingDate) {
      const schedule = await Schedule.findOne({
        year: CURRENT_YEAR,
        monthNumber: Number(bookingMonthNumber),
      })

      if (!schedule) {
        return res.status(400).json({
          success: false,
          message: "Selected booking month is not available",
        })
      }

      if (!schedule.dates.includes(Number(bookingDate))) {
        return res.status(400).json({
          success: false,
          message: "Selected booking date is not available",
        })
      }
    }

    const newInquiry = await InquiryLead.create({
      brandName: brandName.trim(),
      businessType: businessType.trim(),
      targetAudienceType: targetAudienceType.trim(),
      audienceGroups,
      goals,
      brandStage: brandStage.trim(),
      budgetRange: budgetRange.trim(),
      preferredActivities,
      preferredDestinations,
      bookingMonthNumber,
      bookingMonthLabel: bookingMonthLabel?.trim?.() || "",
      bookingDate,
      skippedBooking,
    })

    return res.status(201).json({
      success: true,
      message: "Inquiry submitted successfully",
      data: newInquiry,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to submit inquiry",
      error: error.message,
    })
  }
}


export const createSubmitInquiryLead = async (req, res) => {
  try {
    const validationError = validateInquiryActionPayload(req.body)

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      })
    }

    const payload = buildCommonInquiryActionPayload(req.body)
    const lead = await SubmitInquiryLead.create(payload)

    let emailSent = false

    try {
      await sendInquiryActionMail({
        type: "submit",
        lead,
      })
      emailSent = true
    } catch (mailError) {
      console.log("Submit enquiry mail failed:", mailError.message)
    }

    return res.status(201).json({
      success: true,
      message: "Your enquiry has been submitted successfully.",
      emailSent,
      data: lead,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to submit enquiry",
      error: error.message,
    })
  }
}

export const createWhatsappInquiryLead = async (req, res) => {
  try {
    const validationError = validateInquiryActionPayload(req.body)

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      })
    }

    const payload = buildCommonInquiryActionPayload(req.body)

    const lead = await WhatsappInquiryLead.create({
      ...payload,
      whatsappNumber: req.body.whatsappNumber || "",
      whatsappOpened: true,
    })

    let emailSent = false

    try {
      await sendInquiryActionMail({
        type: "whatsapp",
        lead,
      })
      emailSent = true
    } catch (mailError) {
      console.log("WhatsApp enquiry mail failed:", mailError.message)
    }

    return res.status(201).json({
      success: true,
      message: "Your details are saved. Redirecting to WhatsApp.",
      emailSent,
      data: lead,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to save WhatsApp enquiry",
      error: error.message,
    })
  }
}

export const createSlotBookingInquiryLead = async (req, res) => {
  try {
    const validationError = validateInquiryActionPayload(req.body)

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      })
    }

    const {
      bookingMonthNumber,
      bookingMonthLabel,
      bookingYear,
      bookingDate,
    } = req.body || {}

    if (!bookingMonthNumber || !bookingMonthLabel || !bookingYear || !bookingDate) {
      return res.status(400).json({
        success: false,
        message: "Please select month and date",
      })
    }

    const schedule = await Schedule.findOne({
      year: Number(bookingYear),
      monthNumber: Number(bookingMonthNumber),
    })

    if (!schedule) {
      return res.status(400).json({
        success: false,
        message: "Selected booking month is not available",
      })
    }

    if (!schedule.dates.includes(Number(bookingDate))) {
      return res.status(400).json({
        success: false,
        message: "Selected booking date is not available",
      })
    }

    const payload = buildCommonInquiryActionPayload(req.body)

    const finalBookingDate = new Date(
      Number(bookingYear),
      Number(bookingMonthNumber) - 1,
      Number(bookingDate)
    )

    const slotPayload = {
      bookingMonthNumber: Number(bookingMonthNumber),
      bookingMonthLabel: bookingMonthLabel.trim(),
      bookingYear: Number(bookingYear),
      bookingDay: Number(bookingDate),
      bookingDate: finalBookingDate,
    }

    const lead = await SlotBookingInquiryLead.create({
      ...payload,
      ...slotPayload,
    })

    let emailSent = false

    try {
      await sendInquiryActionMail({
        type: "booking",
        lead,
        booking: slotPayload,
      })
      emailSent = true
    } catch (mailError) {
      console.log("Slot booking enquiry mail failed:", mailError.message)
    }

    return res.status(201).json({
      success: true,
      message: "Your slot booking enquiry has been submitted successfully.",
      emailSent,
      data: lead,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to book slot",
      error: error.message,
    })
  }
}