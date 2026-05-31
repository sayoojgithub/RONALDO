import bcrypt from "bcryptjs"
import {
  PutObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3"
import Admin from "../Models/Admin.js"
import VideoCarousel from "../Models/VideoCarousel.js"
import Activity from "../Models/Activity.js"
import SponsorshipCategory from "../Models/SponsorshipCategory.js"
import Reel from "../Models/Reel.js"
import Review from "../Models/Review.js"
import AddActivity from "../Models/AddActivity.js"
import AboutUsImage from "../Models/AboutUsImage.js"
import PromotionImage from "../Models/PromotionImage.js"
import QuestionAnswer from "../Models/QuestionAnswer.js"
import Schedule from "../Models/Schedule.js"
import SubmitInquiryLead from "../Models/SubmitInquiryLead.js"
import WhatsappInquiryLead from "../Models/WhatsappInquiryLead.js"
import SlotBookingInquiryLead from "../Models/SlotBookingInquiryLead.js"
import Client from "../Models/Client.js"
import generateToken from "../utils/generateToken.js"
import r2 from "../utils/r2Client.js"
const cookieOptions = {
  httpOnly: true,
  secure: false,
  sameSite: "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
}
const getFileExtension = (mimeType) => {
  if (mimeType === "video/mp4") return "mp4"
  if (mimeType === "video/webm") return "webm"
  if (mimeType === "video/quicktime") return "mov"
  return "mp4"
}
const getImageExtension = (mimeType) => {
  if (mimeType === "image/png") return "png"
  if (mimeType === "image/jpeg") return "jpg"
  if (mimeType === "image/jpg") return "jpg"
  if (mimeType === "image/webp") return "webp"
  return "jpg"
}
export const registerAdmin = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      })
    }

    const existingAdmin = await Admin.findOne({ role: "admin" })

    if (existingAdmin) {
      return res.status(400).json({
        success: false,
        message: "Admin already exists. New admin cannot be registered",
      })
    }

    const existingEmail = await Admin.findOne({ email })

    if (existingEmail) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const admin = await Admin.create({
      email,
      password: hashedPassword,
      role: "admin",
    })

    return res.status(201).json({
      success: true,
      message: "Admin registered successfully",
      data: {
        _id: admin._id,
        email: admin.email,
        role: admin.role,
      },
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Admin registration failed",
      error: error.message,
    })
  }
}

export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      })
    }

    const admin = await Admin.findOne({ email })

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      })
    }

    if (admin.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can login here",
      })
    }

    const isPasswordMatched = await bcrypt.compare(password, admin.password)

    if (!isPasswordMatched) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      })
    }

    const token = generateToken(admin._id, admin.role)

    res.cookie("token", token, cookieOptions)

    return res.status(200).json({
      success: true,
      message: "Admin login successful",
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Admin login failed",
      error: error.message,
    })
  }
}

export const logoutAdmin = async (req, res) => {
  try {
    res.cookie("token", "", {
      httpOnly: true,
      sameSite: "lax",
      expires: new Date(0),
    })

    return res.status(200).json({
      success: true,
      message: "Admin logout successful",
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Logout failed",
      error: error.message,
    })
  }
}

export const getAdminDashboard = async (req, res) => {
  try {
    if (!req.user || !req.user._id || !req.user.role) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized user",
      })
    }

    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can access dashboard",
      })
    }

    const admin = await Admin.findById(req.user._id).select("-password")

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      })
    }

    return res.status(200).json({
      success: true,
      message: "Admin dashboard fetched successfully",
      data: {
        _id: admin._id,
        email: admin.email,
        role: admin.role,
      },
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch admin dashboard",
      error: error.message,
    })
  }
}

export const createVideoCarousel = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can add video carousel",
      })
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Video file is required",
      })
    }

    const existingCount = await VideoCarousel.countDocuments()

    if (existingCount >= 3) {
      return res.status(400).json({
        success: false,
        message: "You can add only up to 3 video carousels",
      })
    }

    const ext = getFileExtension(req.file.mimetype)
    const fileName = `video-carousel/${Date.now()}-${Math.round(
      Math.random() * 1e9
    )}.${ext}`

    await r2.send(
      new PutObjectCommand({
        Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
        Key: fileName,
        Body: req.file.buffer,
        ContentType: req.file.mimetype,
      })
    )

    const videoUrl = `${process.env.CLOUDFLARE_R2_PUBLIC_URL}/${fileName}`

    const newVideo = await VideoCarousel.create({
      videoUrl,
      r2Key: fileName,
      isActive: true,
    })

    return res.status(201).json({
      success: true,
      message: "Video carousel added successfully",
      data: newVideo,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to add video carousel",
      error: error.message,
    })
  }
}

export const getAllVideoCarousels = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can view video carousels",
      })
    }

    const videos = await VideoCarousel.find().sort({ createdAt: -1 })

    return res.status(200).json({
      success: true,
      message: "Video carousels fetched successfully",
      data: videos,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch video carousels",
      error: error.message,
    })
  }
}

export const toggleVideoCarouselStatus = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can update video carousel status",
      })
    }

    const { id } = req.params

    const video = await VideoCarousel.findById(id)

    if (!video) {
      return res.status(404).json({
        success: false,
        message: "Video carousel not found",
      })
    }

    video.isActive = !video.isActive
    await video.save()

    return res.status(200).json({
      success: true,
      message: `Video carousel ${
        video.isActive ? "activated" : "deactivated"
      } successfully`,
      data: video,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update video carousel status",
      error: error.message,
    })
  }
}

export const deleteVideoCarousel = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can delete video carousel",
      })
    }

    const { id } = req.params

    const video = await VideoCarousel.findById(id)

    if (!video) {
      return res.status(404).json({
        success: false,
        message: "Video carousel not found",
      })
    }

    await r2.send(
      new DeleteObjectCommand({
        Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
        Key: video.r2Key,
      })
    )

    await VideoCarousel.findByIdAndDelete(id)

    return res.status(200).json({
      success: true,
      message: "Video carousel deleted successfully",
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete video carousel",
      error: error.message,
    })
  }
}

export const createActivity = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can create activity",
      })
    }

    const { name } = req.body

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Activity name is required",
      })
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Background image is required",
      })
    }

    const existingActivity = await Activity.findOne({
      name: { $regex: new RegExp(`^${name.trim()}$`, "i") },
    })

    if (existingActivity) {
      return res.status(400).json({
        success: false,
        message: "Activity name already exists",
      })
    }

    const ext = getImageExtension(req.file.mimetype)
    const fileName = `activities/${Date.now()}-${Math.round(
      Math.random() * 1e9
    )}.${ext}`

    await r2.send(
      new PutObjectCommand({
        Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
        Key: fileName,
        Body: req.file.buffer,
        ContentType: req.file.mimetype,
      })
    )

    const backgroundImage = `${process.env.CLOUDFLARE_R2_PUBLIC_URL}/${fileName}`

    const newActivity = await Activity.create({
      name: name.trim(),
      backgroundImage,
      r2Key: fileName,
      isActive: true,
    })

    return res.status(201).json({
      success: true,
      message: "Activity created successfully",
      data: newActivity,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create activity",
      error: error.message,
    })
  }
}

export const getAllActivities = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can view activities",
      })
    }

    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 3
    const skip = (page - 1) * limit

    const totalActivities = await Activity.countDocuments()

    const activities = await Activity.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)

    const totalPages = Math.ceil(totalActivities / limit)

    return res.status(200).json({
      success: true,
      message: "Activities fetched successfully",
      data: activities,
      pagination: {
        currentPage: page,
        totalPages,
        totalActivities,
        limit,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch activities",
      error: error.message,
    })
  }
}

export const toggleActivityStatus = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can update activity status",
      })
    }

    const { id } = req.params

    const activity = await Activity.findById(id)

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: "Activity not found",
      })
    }

    activity.isActive = !activity.isActive
    await activity.save()

    return res.status(200).json({
      success: true,
      message: `Activity ${
        activity.isActive ? "activated" : "deactivated"
      } successfully`,
      data: activity,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update activity status",
      error: error.message,
    })
  }
}

export const updateActivityBackgroundImage = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can update activity",
      })
    }

    const { id } = req.params

    const activity = await Activity.findById(id)

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: "Activity not found",
      })
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "New background image is required",
      })
    }

    if (activity.r2Key) {
      await r2.send(
        new DeleteObjectCommand({
          Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
          Key: activity.r2Key,
        })
      )
    }

    const ext = getImageExtension(req.file.mimetype)
    const fileName = `activities/${Date.now()}-${Math.round(
      Math.random() * 1e9
    )}.${ext}`

    await r2.send(
      new PutObjectCommand({
        Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
        Key: fileName,
        Body: req.file.buffer,
        ContentType: req.file.mimetype,
      })
    )

    activity.backgroundImage = `${process.env.CLOUDFLARE_R2_PUBLIC_URL}/${fileName}`
    activity.r2Key = fileName

    await activity.save()

    return res.status(200).json({
      success: true,
      message: "Activity background image updated successfully",
      data: activity,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update activity background image",
      error: error.message,
    })
  }
}

export const createSponsorshipCategory = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can create sponsorship category",
      })
    }

    const { name } = req.body

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category name is required",
      })
    }

    const existingCategory = await SponsorshipCategory.findOne({
      name: { $regex: new RegExp(`^${name.trim()}$`, "i") },
    })

    if (existingCategory) {
      return res.status(400).json({
        success: false,
        message: "Category name already exists",
      })
    }

    const newCategory = await SponsorshipCategory.create({
      name: name.trim(),
      isActive: true,
    })

    return res.status(201).json({
      success: true,
      message: "Sponsorship category created successfully",
      data: newCategory,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create sponsorship category",
      error: error.message,
    })
  }
}

export const getAllSponsorshipCategories = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can view sponsorship categories",
      })
    }

    const page = Number(req.query.page) || 1
    const limit = 3
    const search = req.query.search?.trim() || ""
    const skip = (page - 1) * limit

    const filter = search
      ? {
          name: { $regex: search, $options: "i" },
        }
      : {}

    const totalCategories = await SponsorshipCategory.countDocuments(filter)

    const categories = await SponsorshipCategory.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)

    const totalPages = Math.ceil(totalCategories / limit)

    return res.status(200).json({
      success: true,
      message: "Sponsorship categories fetched successfully",
      data: categories,
      pagination: {
        currentPage: page,
        totalPages,
        totalCategories,
        limit,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch sponsorship categories",
      error: error.message,
    })
  }
}

export const toggleSponsorshipCategoryStatus = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can update sponsorship category status",
      })
    }

    const { id } = req.params

    const category = await SponsorshipCategory.findById(id)

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Sponsorship category not found",
      })
    }

    category.isActive = !category.isActive
    await category.save()

    return res.status(200).json({
      success: true,
      message: `Sponsorship category ${
        category.isActive ? "activated" : "deactivated"
      } successfully`,
      data: category,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update sponsorship category status",
      error: error.message,
    })
  }
}

export const updateSponsorshipCategory = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can update sponsorship category",
      })
    }

    const { id } = req.params
    const { name } = req.body

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category name is required",
      })
    }

    const category = await SponsorshipCategory.findById(id)

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Sponsorship category not found",
      })
    }

    const existingCategory = await SponsorshipCategory.findOne({
      _id: { $ne: id },
      name: { $regex: new RegExp(`^${name.trim()}$`, "i") },
    })

    if (existingCategory) {
      return res.status(400).json({
        success: false,
        message: "Category name already exists",
      })
    }

    category.name = name.trim()
    await category.save()

    return res.status(200).json({
      success: true,
      message: "Sponsorship category updated successfully",
      data: category,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update sponsorship category",
      error: error.message,
    })
  }
}

export const createReel = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can create reel",
      })
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Reel video is required",
      })
    }

    const ext = getFileExtension(req.file.mimetype)
    const fileName = `reels/${Date.now()}-${Math.round(
      Math.random() * 1e9
    )}.${ext}`

    await r2.send(
      new PutObjectCommand({
        Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
        Key: fileName,
        Body: req.file.buffer,
        ContentType: req.file.mimetype,
      })
    )

    const videoUrl = `${process.env.CLOUDFLARE_R2_PUBLIC_URL}/${fileName}`

    const newReel = await Reel.create({
      videoUrl,
      r2Key: fileName,
      isActive: true,
    })

    return res.status(201).json({
      success: true,
      message: "Reel added successfully",
      data: newReel,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to add reel",
      error: error.message,
    })
  }
}

export const getAllReels = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can view reels",
      })
    }

    const page = Number(req.query.page) || 1
    const limit = 3
    const skip = (page - 1) * limit

    const totalReels = await Reel.countDocuments()

    const reels = await Reel.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)

    const totalPages = Math.ceil(totalReels / limit)

    return res.status(200).json({
      success: true,
      message: "Reels fetched successfully",
      data: reels,
      pagination: {
        currentPage: page,
        totalPages,
        totalReels,
        limit,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch reels",
      error: error.message,
    })
  }
}

export const toggleReelStatus = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can update reel status",
      })
    }

    const { id } = req.params

    const reel = await Reel.findById(id)

    if (!reel) {
      return res.status(404).json({
        success: false,
        message: "Reel not found",
      })
    }

    reel.isActive = !reel.isActive
    await reel.save()

    return res.status(200).json({
      success: true,
      message: `Reel ${reel.isActive ? "activated" : "deactivated"} successfully`,
      data: reel,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update reel status",
      error: error.message,
    })
  }
}

export const deleteReel = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can delete reel",
      })
    }

    const { id } = req.params

    const reel = await Reel.findById(id)

    if (!reel) {
      return res.status(404).json({
        success: false,
        message: "Reel not found",
      })
    }

    await r2.send(
      new DeleteObjectCommand({
        Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
        Key: reel.r2Key,
      })
    )

    await Reel.findByIdAndDelete(id)

    return res.status(200).json({
      success: true,
      message: "Reel deleted successfully",
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete reel",
      error: error.message,
    })
  }
}

export const createReview = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can create review",
      })
    }

    const { name, designation, reviewText } = req.body

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name is required",
      })
    }

    if (!designation || !designation.trim()) {
      return res.status(400).json({
        success: false,
        message: "Designation is required",
      })
    }

    if (!reviewText || !reviewText.trim()) {
      return res.status(400).json({
        success: false,
        message: "Review text is required",
      })
    }

    const newReview = await Review.create({
      name: name.trim(),
      designation: designation.trim(),
      reviewText: reviewText.trim(),
      isActive: true,
    })

    return res.status(201).json({
      success: true,
      message: "Review created successfully",
      data: newReview,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create review",
      error: error.message,
    })
  }
}

export const getAllReviews = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can view reviews",
      })
    }

    const page = Number(req.query.page) || 1
    const limit = 3
    const search = req.query.search?.trim() || ""
    const skip = (page - 1) * limit

    const filter = search
      ? {
          name: { $regex: search, $options: "i" },
        }
      : {}

    const totalReviews = await Review.countDocuments(filter)

    const reviews = await Review.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)

    const totalPages = Math.ceil(totalReviews / limit)

    return res.status(200).json({
      success: true,
      message: "Reviews fetched successfully",
      data: reviews,
      pagination: {
        currentPage: page,
        totalPages,
        totalReviews,
        limit,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch reviews",
      error: error.message,
    })
  }
}

export const updateReview = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can update review",
      })
    }

    const { id } = req.params
    const { name, designation, reviewText } = req.body

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name is required",
      })
    }

    if (!designation || !designation.trim()) {
      return res.status(400).json({
        success: false,
        message: "Designation is required",
      })
    }

    if (!reviewText || !reviewText.trim()) {
      return res.status(400).json({
        success: false,
        message: "Review text is required",
      })
    }

    const review = await Review.findById(id)

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found",
      })
    }

    review.name = name.trim()
    review.designation = designation.trim()
    review.reviewText = reviewText.trim()

    await review.save()

    return res.status(200).json({
      success: true,
      message: "Review updated successfully",
      data: review,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update review",
      error: error.message,
    })
  }
}

export const toggleReviewStatus = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can update review status",
      })
    }

    const { id } = req.params

    const review = await Review.findById(id)

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found",
      })
    }

    review.isActive = !review.isActive
    await review.save()

    return res.status(200).json({
      success: true,
      message: `Review ${review.isActive ? "activated" : "deactivated"} successfully`,
      data: review,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update review status",
      error: error.message,
    })
  }
}

export const deleteReview = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can delete review",
      })
    }

    const { id } = req.params

    const review = await Review.findById(id)

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found",
      })
    }

    await Review.findByIdAndDelete(id)

    return res.status(200).json({
      success: true,
      message: "Review deleted successfully",
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete review",
      error: error.message,
    })
  }
}




const parseAddActivityPayload = (payload) => {
  if (!payload) return null
  if (typeof payload === "object") return payload

  try {
    return JSON.parse(payload)
  } catch (error) {
    return null
  }
}

const uploadImageToR2 = async (file, folder = "added-activities") => {
  const ext = getImageExtension(file.mimetype)
  const fileName = `${folder}/${Date.now()}-${Math.round(Math.random() * 1e9)}.${ext}`

  await r2.send(
    new PutObjectCommand({
      Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
      Key: fileName,
      Body: file.buffer,
      ContentType: file.mimetype,
    })
  )

  return {
    url: `${process.env.CLOUDFLARE_R2_PUBLIC_URL}/${fileName}`,
    key: fileName,
  }
}

const validateAddActivityData = (data) => {
  if (!data?.activityId) return "Activity is required"
  if (!data?.name?.trim()) return "Name is required"
  if (!data?.destination?.trim()) return "Destination is required"
  if (!data?.date) return "Date is required"
  if (!data?.time?.trim()) return "Time is required"

  if (!Array.isArray(data?.sponsorshipCategories) || !data.sponsorshipCategories.length) {
    return "At least one sponsorship category is required"
  }

  if (!data?.description?.trim()) return "Description is required"

  if (
    data?.ageRange?.from === undefined ||
    data?.ageRange?.to === undefined ||
    data?.ageRange?.from === null ||
    data?.ageRange?.to === null
  ) {
    return "Age range is required"
  }

  if (data?.footfall === undefined || data?.footfall === null) {
    return "Footfall is required"
  }

  if (!Array.isArray(data?.audiences) || !data.audiences.length) {
    return "At least one audience is required"
  }

  if (!Array.isArray(data?.benefits) || !data.benefits.length) {
    return "At least one benefit is required"
  }

  if (
    !Array.isArray(data?.sponsorshipOpportunities) ||
    !data.sponsorshipOpportunities.length
  ) {
    return "At least one sponsorship opportunity is required"
  }

  for (let i = 0; i < data.sponsorshipOpportunities.length; i += 1) {
    const item = data.sponsorshipOpportunities[i]

    if (!item?.heading?.trim()) {
      return `Opportunity ${i + 1}: heading is required`
    }

    if (!item?.primaryDescription?.trim()) {
      return `Opportunity ${i + 1}: primary description is required`
    }

    if (!item?.secondaryDescription?.trim()) {
      return `Opportunity ${i + 1}: secondary description is required`
    }

    if (item?.totalAmount === undefined || item?.totalAmount === null) {
      return `Opportunity ${i + 1}: total amount is required`
    }

    if (!Array.isArray(item?.deliverables) || !item.deliverables.length) {
      return `Opportunity ${i + 1}: at least one deliverable is required`
    }

    for (let j = 0; j < item.deliverables.length; j += 1) {
      const deliverable = item.deliverables[j]

      if (!deliverable?.text?.trim()) {
        return `Opportunity ${i + 1}: deliverable ${j + 1} text is required`
      }

      if (
        deliverable?.quantity === undefined ||
        deliverable?.quantity === null ||
        deliverable?.quantity === ""
      ) {
        return `Opportunity ${i + 1}: deliverable ${j + 1} quantity is required`
      }
    }
  }

  return ""
}

export const getActivityOptions = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can view activity options",
      })
    }

    const activities = await Activity.find({ isActive: true })
      .select("_id name")
      .sort({ createdAt: -1 })

    return res.status(200).json({
      success: true,
      message: "Activity options fetched successfully",
      data: activities,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch activity options",
      error: error.message,
    })
  }
}

export const getSponsorshipCategoryOptions = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can view sponsorship category options",
      })
    }

    const categories = await SponsorshipCategory.find({ isActive: true })
      .select("_id name")
      .sort({ createdAt: -1 })

    return res.status(200).json({
      success: true,
      message: "Sponsorship category options fetched successfully",
      data: categories,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch sponsorship category options",
      error: error.message,
    })
  }
}

export const createAddActivity = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can create added activity",
      })
    }

    const payload = parseAddActivityPayload(req.body.payload)
    const validationError = validateAddActivityData(payload)

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      })
    }

    const primaryImageFile = req.files?.primaryImage?.[0]
    const secondaryImageFile = req.files?.secondaryImage?.[0]

    if (!primaryImageFile) {
      return res.status(400).json({
        success: false,
        message: "Primary image is required",
      })
    }

    if (!secondaryImageFile) {
      return res.status(400).json({
        success: false,
        message: "Secondary image is required",
      })
    }

    const activityExists = await Activity.findById(payload.activityId)
    if (!activityExists) {
      return res.status(404).json({
        success: false,
        message: "Selected activity not found",
      })
    }

    const sponsorshipCount = await SponsorshipCategory.countDocuments({
      _id: { $in: payload.sponsorshipCategories },
    })

    if (sponsorshipCount !== payload.sponsorshipCategories.length) {
      return res.status(400).json({
        success: false,
        message: "One or more sponsorship categories are invalid",
      })
    }

    const uploadedPrimary = await uploadImageToR2(primaryImageFile)
    const uploadedSecondary = await uploadImageToR2(secondaryImageFile)

    const newItem = await AddActivity.create({
      activity: payload.activityId,
      primaryImage: uploadedPrimary.url,
      primaryImageR2Key: uploadedPrimary.key,
      secondaryImage: uploadedSecondary.url,
      secondaryImageR2Key: uploadedSecondary.key,
      name: payload.name.trim(),
      destination: payload.destination.trim(),
      date: payload.date,
      time: payload.time.trim(),
      sponsorshipCategories: payload.sponsorshipCategories,
      description: payload.description.trim(),
      ageRange: {
        from: Number(payload.ageRange.from),
        to: Number(payload.ageRange.to),
      },
      footfall: Number(payload.footfall),
      audiences: payload.audiences.map((item) => item.trim()),
      benefits: payload.benefits.map((item) => item.trim()),
      sponsorshipOpportunities: payload.sponsorshipOpportunities.map((item) => ({
        heading: item.heading.trim(),
        primaryDescription: item.primaryDescription.trim(),
        secondaryDescription: item.secondaryDescription.trim(),
        totalAmount: Number(item.totalAmount),
        deliverables: item.deliverables.map((deliverable) => ({
          text: deliverable.text.trim(),
          quantity: Number(deliverable.quantity),
        })),
      })),
      isActive: true,
    })

    const populatedItem = await AddActivity.findById(newItem._id)
      .populate("activity", "name")
      .populate("sponsorshipCategories", "name")

    return res.status(201).json({
      success: true,
      message: "Added activity created successfully",
      data: populatedItem,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create added activity",
      error: error.message,
    })
  }
}

export const getAllAddActivities = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can view added activities",
      })
    }

    const page = Number(req.query.page) || 1
    const limit = 4
    const search = req.query.search?.trim() || ""
    const skip = (page - 1) * limit

    const filter = search
      ? {
          $or: [
            { name: { $regex: search, $options: "i" } },
            { destination: { $regex: search, $options: "i" } },
          ],
        }
      : {}

    const totalItems = await AddActivity.countDocuments(filter)

    const items = await AddActivity.find(filter)
      .populate("activity", "name")
      .populate("sponsorshipCategories", "name")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)

    const totalPages = Math.ceil(totalItems / limit)

    return res.status(200).json({
      success: true,
      message: "Added activities fetched successfully",
      data: items,
      pagination: {
        currentPage: page,
        totalPages,
        totalItems,
        limit,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch added activities",
      error: error.message,
    })
  }
}

export const updateAddActivity = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can update added activity",
      })
    }

    const { id } = req.params
    const payload = parseAddActivityPayload(req.body.payload)
    const validationError = validateAddActivityData(payload)

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      })
    }

    const item = await AddActivity.findById(id)
    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Added activity not found",
      })
    }

    const activityExists = await Activity.findById(payload.activityId)
    if (!activityExists) {
      return res.status(404).json({
        success: false,
        message: "Selected activity not found",
      })
    }

    const sponsorshipCount = await SponsorshipCategory.countDocuments({
      _id: { $in: payload.sponsorshipCategories },
    })

    if (sponsorshipCount !== payload.sponsorshipCategories.length) {
      return res.status(400).json({
        success: false,
        message: "One or more sponsorship categories are invalid",
      })
    }

    const primaryImageFile = req.files?.primaryImage?.[0]
    const secondaryImageFile = req.files?.secondaryImage?.[0]

    if (primaryImageFile) {
      if (item.primaryImageR2Key) {
        await r2.send(
          new DeleteObjectCommand({
            Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
            Key: item.primaryImageR2Key,
          })
        )
      }

      const uploadedPrimary = await uploadImageToR2(primaryImageFile)
      item.primaryImage = uploadedPrimary.url
      item.primaryImageR2Key = uploadedPrimary.key
    }

    if (secondaryImageFile) {
      if (item.secondaryImageR2Key) {
        await r2.send(
          new DeleteObjectCommand({
            Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
            Key: item.secondaryImageR2Key,
          })
        )
      }

      const uploadedSecondary = await uploadImageToR2(secondaryImageFile)
      item.secondaryImage = uploadedSecondary.url
      item.secondaryImageR2Key = uploadedSecondary.key
    }

    item.activity = payload.activityId
    item.name = payload.name.trim()
    item.destination = payload.destination.trim()
    item.date = payload.date
    item.time = payload.time.trim()
    item.sponsorshipCategories = payload.sponsorshipCategories
    item.description = payload.description.trim()
    item.ageRange = {
      from: Number(payload.ageRange.from),
      to: Number(payload.ageRange.to),
    }
    item.footfall = Number(payload.footfall)
    item.audiences = payload.audiences.map((audience) => audience.trim())
    item.benefits = payload.benefits.map((benefit) => benefit.trim())
    item.sponsorshipOpportunities = payload.sponsorshipOpportunities.map((opportunity) => ({
      heading: opportunity.heading.trim(),
      primaryDescription: opportunity.primaryDescription.trim(),
      secondaryDescription: opportunity.secondaryDescription.trim(),
      totalAmount: Number(opportunity.totalAmount),
      deliverables: opportunity.deliverables.map((deliverable) => ({
        text: deliverable.text.trim(),
        quantity: Number(deliverable.quantity),
      })),
    }))

    await item.save()

    const updatedItem = await AddActivity.findById(item._id)
      .populate("activity", "name")
      .populate("sponsorshipCategories", "name")

    return res.status(200).json({
      success: true,
      message: "Added activity updated successfully",
      data: updatedItem,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update added activity",
      error: error.message,
    })
  }
}

export const toggleAddActivityStatus = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can update added activity status",
      })
    }

    const { id } = req.params
    const item = await AddActivity.findById(id)

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Added activity not found",
      })
    }

    item.isActive = !item.isActive
    await item.save()

    return res.status(200).json({
      success: true,
      message: `Added activity ${
        item.isActive ? "activated" : "deactivated"
      } successfully`,
      data: item,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update added activity status",
      error: error.message,
    })
  }
}


export const createAboutUsImage = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can add about us image",
      })
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "About us image is required",
      })
    }

    const existingImage = await AboutUsImage.findOne()

    if (existingImage) {
      return res.status(400).json({
        success: false,
        message: "Only one about us image is allowed. Delete the existing one first",
      })
    }

    const ext = getImageExtension(req.file.mimetype)
    const fileName = `about-us/${Date.now()}-${Math.round(
      Math.random() * 1e9
    )}.${ext}`

    await r2.send(
      new PutObjectCommand({
        Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
        Key: fileName,
        Body: req.file.buffer,
        ContentType: req.file.mimetype,
      })
    )

    const imageUrl = `${process.env.CLOUDFLARE_R2_PUBLIC_URL}/${fileName}`

    const newAboutUsImage = await AboutUsImage.create({
      imageUrl,
      r2Key: fileName,
    })

    return res.status(201).json({
      success: true,
      message: "About us image added successfully",
      data: newAboutUsImage,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to add about us image",
      error: error.message,
    })
  }
}

export const getAboutUsImage = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can view about us image",
      })
    }

    const aboutUsImage = await AboutUsImage.findOne().sort({ createdAt: -1 })

    return res.status(200).json({
      success: true,
      message: "About us image fetched successfully",
      data: aboutUsImage || null,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch about us image",
      error: error.message,
    })
  }
}

export const deleteAboutUsImage = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can delete about us image",
      })
    }

    const aboutUsImage = await AboutUsImage.findById(req.params.id)

    if (!aboutUsImage) {
      return res.status(404).json({
        success: false,
        message: "About us image not found",
      })
    }

    await r2.send(
      new DeleteObjectCommand({
        Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
        Key: aboutUsImage.r2Key,
      })
    )

    await AboutUsImage.findByIdAndDelete(req.params.id)

    return res.status(200).json({
      success: true,
      message: "About us image deleted successfully",
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete about us image",
      error: error.message,
    })
  }
}

export const createPromotionImage = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can add promotion image",
      })
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Promotion image is required",
      })
    }

    const existingImage = await PromotionImage.findOne()

    if (existingImage) {
      return res.status(400).json({
        success: false,
        message: "Only one promotion image is allowed. Delete the existing one first",
      })
    }

    const ext = getImageExtension(req.file.mimetype)
    const fileName = `promotion-image/${Date.now()}-${Math.round(
      Math.random() * 1e9
    )}.${ext}`

    await r2.send(
      new PutObjectCommand({
        Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
        Key: fileName,
        Body: req.file.buffer,
        ContentType: req.file.mimetype,
      })
    )

    const imageUrl = `${process.env.CLOUDFLARE_R2_PUBLIC_URL}/${fileName}`

    const newPromotionImage = await PromotionImage.create({
      imageUrl,
      r2Key: fileName,
    })

    return res.status(201).json({
      success: true,
      message: "Promotion image added successfully",
      data: newPromotionImage,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to add promotion image",
      error: error.message,
    })
  }
}

export const getPromotionImage = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can view promotion image",
      })
    }

    const promotionImage = await PromotionImage.findOne().sort({ createdAt: -1 })

    return res.status(200).json({
      success: true,
      message: "Promotion image fetched successfully",
      data: promotionImage || null,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch promotion image",
      error: error.message,
    })
  }
}

export const deletePromotionImage = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can delete promotion image",
      })
    }

    const promotionImage = await PromotionImage.findById(req.params.id)

    if (!promotionImage) {
      return res.status(404).json({
        success: false,
        message: "Promotion image not found",
      })
    }

    await r2.send(
      new DeleteObjectCommand({
        Bucket: process.env.CLOUDFLARE_R2_BUCKET_NAME,
        Key: promotionImage.r2Key,
      })
    )

    await PromotionImage.findByIdAndDelete(req.params.id)

    return res.status(200).json({
      success: true,
      message: "Promotion image deleted successfully",
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete promotion image",
      error: error.message,
    })
  }
}

export const createQuestionAnswer = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can create question and answer",
      })
    }

    const { question, answer } = req.body

    if (!question || !question.trim()) {
      return res.status(400).json({
        success: false,
        message: "Question is required",
      })
    }

    if (!answer || !answer.trim()) {
      return res.status(400).json({
        success: false,
        message: "Answer is required",
      })
    }

    const existingQuestion = await QuestionAnswer.findOne({
      question: { $regex: new RegExp(`^${question.trim()}$`, "i") },
    })

    if (existingQuestion) {
      return res.status(400).json({
        success: false,
        message: "Question already exists",
      })
    }

    const newQuestionAnswer = await QuestionAnswer.create({
      question: question.trim(),
      answer: answer.trim(),
      isActive: true,
    })

    return res.status(201).json({
      success: true,
      message: "Question and answer created successfully",
      data: newQuestionAnswer,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create question and answer",
      error: error.message,
    })
  }
}

export const getAllQuestionAnswers = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can view question and answers",
      })
    }

    const page = Number(req.query.page) || 1
    const limit = 2
    const search = req.query.search?.trim() || ""
    const skip = (page - 1) * limit

    const filter = search
      ? {
          $or: [
            { question: { $regex: search, $options: "i" } },
            { answer: { $regex: search, $options: "i" } },
          ],
        }
      : {}

    const totalQuestionAnswers = await QuestionAnswer.countDocuments(filter)

    const questionAnswers = await QuestionAnswer.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)

    const totalPages = Math.ceil(totalQuestionAnswers / limit)

    return res.status(200).json({
      success: true,
      message: "Question and answers fetched successfully",
      data: questionAnswers,
      pagination: {
        currentPage: page,
        totalPages,
        totalQuestionAnswers,
        limit,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch question and answers",
      error: error.message,
    })
  }
}

export const updateQuestionAnswer = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can update question and answer",
      })
    }

    const { id } = req.params
    const { question, answer } = req.body

    if (!question || !question.trim()) {
      return res.status(400).json({
        success: false,
        message: "Question is required",
      })
    }

    if (!answer || !answer.trim()) {
      return res.status(400).json({
        success: false,
        message: "Answer is required",
      })
    }

    const existingItem = await QuestionAnswer.findById(id)

    if (!existingItem) {
      return res.status(404).json({
        success: false,
        message: "Question and answer not found",
      })
    }

    const duplicateQuestion = await QuestionAnswer.findOne({
      _id: { $ne: id },
      question: { $regex: new RegExp(`^${question.trim()}$`, "i") },
    })

    if (duplicateQuestion) {
      return res.status(400).json({
        success: false,
        message: "Question already exists",
      })
    }

    existingItem.question = question.trim()
    existingItem.answer = answer.trim()

    await existingItem.save()

    return res.status(200).json({
      success: true,
      message: "Question and answer updated successfully",
      data: existingItem,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update question and answer",
      error: error.message,
    })
  }
}

export const toggleQuestionAnswerStatus = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can update question and answer status",
      })
    }

    const { id } = req.params

    const item = await QuestionAnswer.findById(id)

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Question and answer not found",
      })
    }

    item.isActive = !item.isActive
    await item.save()

    return res.status(200).json({
      success: true,
      message: `Question and answer ${
        item.isActive ? "activated" : "deactivated"
      } successfully`,
      data: item,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update question and answer status",
      error: error.message,
    })
  }
}

export const deleteQuestionAnswer = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can delete question and answer",
      })
    }

    const { id } = req.params

    const item = await QuestionAnswer.findById(id)

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Question and answer not found",
      })
    }

    await QuestionAnswer.findByIdAndDelete(id)

    return res.status(200).json({
      success: true,
      message: "Question and answer deleted successfully",
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete question and answer",
      error: error.message,
    })
  }
}

const CURRENT_YEAR = new Date().getFullYear()

const getMonthLabel = (monthNumber) => {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]
  return months[monthNumber - 1] || ""
}

const getDaysInMonth = (year, monthNumber) => {
  return new Date(year, monthNumber, 0).getDate()
}

const sanitizeDates = (dates = [], year, monthNumber) => {
  const maxDay = getDaysInMonth(year, monthNumber)

  return [...new Set((dates || []).map(Number))]
    .filter((day) => Number.isInteger(day) && day >= 1 && day <= maxDay)
    .sort((a, b) => a - b)
}

export const createSchedule = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can create schedule",
      })
    }

    const { monthNumber, dates } = req.body

    if (!monthNumber || !Number.isInteger(Number(monthNumber))) {
      return res.status(400).json({
        success: false,
        message: "Valid month is required",
      })
    }

    const parsedMonth = Number(monthNumber)

    if (parsedMonth < 1 || parsedMonth > 12) {
      return res.status(400).json({
        success: false,
        message: "Month must be between 1 and 12",
      })
    }

    const existingSchedule = await Schedule.findOne({
      year: CURRENT_YEAR,
      monthNumber: parsedMonth,
    })

    if (existingSchedule) {
      return res.status(400).json({
        success: false,
        message: "This month already exists. Edit it instead",
      })
    }

    const cleanedDates = sanitizeDates(dates, CURRENT_YEAR, parsedMonth)

    const newSchedule = await Schedule.create({
      year: CURRENT_YEAR,
      monthNumber: parsedMonth,
      monthLabel: getMonthLabel(parsedMonth),
      dates: cleanedDates,
    })

    return res.status(201).json({
      success: true,
      message: "Schedule created successfully",
      data: newSchedule,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create schedule",
      error: error.message,
    })
  }
}

export const getAllSchedules = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can view schedules",
      })
    }

    const schedules = await Schedule.find({ year: CURRENT_YEAR }).sort({
      monthNumber: 1,
    })

    return res.status(200).json({
      success: true,
      message: "Schedules fetched successfully",
      data: schedules,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch schedules",
      error: error.message,
    })
  }
}

export const updateSchedule = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can update schedule",
      })
    }

    const { id } = req.params
    const { monthNumber, dates } = req.body

    if (!monthNumber || !Number.isInteger(Number(monthNumber))) {
      return res.status(400).json({
        success: false,
        message: "Valid month is required",
      })
    }

    const parsedMonth = Number(monthNumber)

    if (parsedMonth < 1 || parsedMonth > 12) {
      return res.status(400).json({
        success: false,
        message: "Month must be between 1 and 12",
      })
    }

    const schedule = await Schedule.findById(id)

    if (!schedule) {
      return res.status(404).json({
        success: false,
        message: "Schedule not found",
      })
    }

    const duplicateSchedule = await Schedule.findOne({
      _id: { $ne: id },
      year: CURRENT_YEAR,
      monthNumber: parsedMonth,
    })

    if (duplicateSchedule) {
      return res.status(400).json({
        success: false,
        message: "Another schedule already exists for this month",
      })
    }

    const cleanedDates = sanitizeDates(dates, CURRENT_YEAR, parsedMonth)

    schedule.year = CURRENT_YEAR
    schedule.monthNumber = parsedMonth
    schedule.monthLabel = getMonthLabel(parsedMonth)
    schedule.dates = cleanedDates

    await schedule.save()

    return res.status(200).json({
      success: true,
      message: "Schedule updated successfully",
      data: schedule,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update schedule",
      error: error.message,
    })
  }
}



const buildEnquirySearchFilter = (search = "") => {
  const cleanSearch = search?.trim() || ""

  if (!cleanSearch) return {}

  return {
    $or: [
      { contactName: { $regex: cleanSearch, $options: "i" } },
      { contactEmail: { $regex: cleanSearch, $options: "i" } },
      { contactPhone: { $regex: cleanSearch, $options: "i" } },
    ],
  }
}

const getPaginatedEnquiryLeads = async ({
  req,
  res,
  Model,
  messageLabel,
  sort = { createdAt: -1 },
}) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: `Only admin can view ${messageLabel}`,
      })
    }

    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 6
    const search = req.query.search?.trim() || ""
    const skip = (page - 1) * limit

    const filter = buildEnquirySearchFilter(search)

    const totalItems = await Model.countDocuments(filter)

    const items = await Model.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limit)

    const totalPages = Math.ceil(totalItems / limit)

    return res.status(200).json({
      success: true,
      message: `${messageLabel} fetched successfully`,
      data: items,
      pagination: {
        currentPage: page,
        totalPages,
        totalItems,
        limit,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: `Failed to fetch ${messageLabel}`,
      error: error.message,
    })
  }
}

export const getSubmitInquiryLeads = async (req, res) => {
  return getPaginatedEnquiryLeads({
    req,
    res,
    Model: SubmitInquiryLead,
    messageLabel: "submit enquiries",
    sort: { createdAt: -1 },
  })
}

export const getWhatsappInquiryLeads = async (req, res) => {
  return getPaginatedEnquiryLeads({
    req,
    res,
    Model: WhatsappInquiryLead,
    messageLabel: "WhatsApp enquiries",
    sort: { createdAt: -1 },
  })
}

export const getSlotBookingInquiryLeads = async (req, res) => {
  const sortDate = req.query.sortDate === "asc" ? 1 : -1

  return getPaginatedEnquiryLeads({
    req,
    res,
    Model: SlotBookingInquiryLead,
    messageLabel: "slot booking enquiries",

    // Important:
    // Sort using stored booking parts, not UTC bookingDate,
    // because bookingDate can appear one day behind due timezone.
    sort: {
      bookingYear: sortDate,
      bookingMonthNumber: sortDate,
      bookingDay: sortDate,
      createdAt: -1,
    },
  })
}


export const getAllClientsForAdmin = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can view clients",
      })
    }

    const page = Number(req.query.page) || 1
    const limit = Number(req.query.limit) || 6
    const search = req.query.search?.trim() || ""
    const skip = (page - 1) * limit

    const filter = search
      ? {
          name: { $regex: search, $options: "i" },
        }
      : {}

    const totalClients = await Client.countDocuments(filter)

    const clients = await Client.find(filter)
      .select("-otp")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)

    const totalPages = Math.ceil(totalClients / limit)

    return res.status(200).json({
      success: true,
      message: "Clients fetched successfully",
      data: clients,
      pagination: {
        currentPage: page,
        totalPages,
        totalClients,
        limit,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch clients",
      error: error.message,
    })
  }
}

export const toggleClientBlockedStatus = async (req, res) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Only admin can update client status",
      })
    }

    const { id } = req.params

    const client = await Client.findById(id)

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client not found",
      })
    }

    client.isBlocked = !client.isBlocked
    await client.save()

    return res.status(200).json({
      success: true,
      message: `Client ${
        client.isBlocked ? "blocked" : "unblocked"
      } successfully`,
      data: {
        _id: client._id,
        name: client.name,
        email: client.email,
        phone: client.phone,
        role: client.role,
        isActive: client.isActive,
        isBlocked: client.isBlocked,
        createdAt: client.createdAt,
        updatedAt: client.updatedAt,
      },
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update client status",
      error: error.message,
    })
  }
}