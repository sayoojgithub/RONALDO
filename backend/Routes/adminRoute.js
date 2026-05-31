import express from "express"
import {
  registerAdmin,
  loginAdmin,
  logoutAdmin,
  getAdminDashboard,
   createVideoCarousel,
  getAllVideoCarousels,
  toggleVideoCarouselStatus,
  deleteVideoCarousel,
  createActivity,
  getAllActivities,
  toggleActivityStatus,
  updateActivityBackgroundImage,
  createSponsorshipCategory,
  getAllSponsorshipCategories,
  toggleSponsorshipCategoryStatus,
  updateSponsorshipCategory,
  createReel,
  getAllReels,
  toggleReelStatus,
  deleteReel,
   createReview,
  getAllReviews,
  updateReview,
  toggleReviewStatus,
  deleteReview,

  createAddActivity,
  getAllAddActivities,
  updateAddActivity,
  toggleAddActivityStatus,
  getActivityOptions,
  getSponsorshipCategoryOptions,
  createAboutUsImage,
getAboutUsImage,
deleteAboutUsImage,
createPromotionImage,
getPromotionImage,
deletePromotionImage,
createQuestionAnswer,
getAllQuestionAnswers,
updateQuestionAnswer,
toggleQuestionAnswerStatus,
deleteQuestionAnswer,
createSchedule,
getAllSchedules,
updateSchedule,
getSubmitInquiryLeads,
getWhatsappInquiryLeads,
getSlotBookingInquiryLeads,
getAllClientsForAdmin,
toggleClientBlockedStatus,
} from "../Controllers/adminController.js"
import { extractUserFromToken } from "../middleware/authMiddleware.js"
import uploadVideo from "../middleware/uploadVideo.js"
import uploadImage from "../middleware/uploadImage.js"
const router = express.Router()

router.post("/register", registerAdmin)
router.post("/login", loginAdmin)
router.post("/logout", logoutAdmin)
router.get("/dashboard", extractUserFromToken, getAdminDashboard)

//video carousel//
router.post(
  "/video-carousel",
  extractUserFromToken,
  uploadVideo.single("video"),
  createVideoCarousel
)

router.get(
  "/video-carousel",
  extractUserFromToken,
  getAllVideoCarousels
)

router.patch(
  "/video-carousel/:id/toggle",
  extractUserFromToken,
  toggleVideoCarouselStatus
)

router.delete(
  "/video-carousel/:id",
  extractUserFromToken,
  deleteVideoCarousel
)

//Activity creation//
router.post(
  "/activity",
  extractUserFromToken,
  uploadImage.single("backgroundImage"),
  createActivity
)

router.get(
  "/activity",
  extractUserFromToken,
  getAllActivities
)

router.patch(
  "/activity/:id/toggle",
  extractUserFromToken,
  toggleActivityStatus
)

router.put(
  "/activity/:id/background-image",
  extractUserFromToken,
  uploadImage.single("backgroundImage"),
  updateActivityBackgroundImage
)


//sponsor category//
router.post(
  "/sponsorship-category",
  extractUserFromToken,
  createSponsorshipCategory
)

router.get(
  "/sponsorship-category",
  extractUserFromToken,
  getAllSponsorshipCategories
)

router.patch(
  "/sponsorship-category/:id/toggle",
  extractUserFromToken,
  toggleSponsorshipCategoryStatus
)

router.put(
  "/sponsorship-category/:id",
  extractUserFromToken,
  updateSponsorshipCategory
)

//reel//
router.post(
  "/reel",
  extractUserFromToken,
  uploadVideo.single("video"),
  createReel
)

router.get(
  "/reel",
  extractUserFromToken,
  getAllReels
)

router.patch(
  "/reel/:id/toggle",
  extractUserFromToken,
  toggleReelStatus
)

router.delete(
  "/reel/:id",
  extractUserFromToken,
  deleteReel
)
//review//
router.post("/review", extractUserFromToken, createReview)

router.get("/review", extractUserFromToken, getAllReviews)

router.put("/review/:id", extractUserFromToken, updateReview)

router.patch("/review/:id/toggle", extractUserFromToken, toggleReviewStatus)

router.delete("/review/:id", extractUserFromToken, deleteReview)

//add activity//
router.get(
  "/activity-options",
  extractUserFromToken,
  getActivityOptions
)

router.get(
  "/sponsorship-category-options",
  extractUserFromToken,
  getSponsorshipCategoryOptions
)

router.post(
  "/add-activity",
  extractUserFromToken,
  uploadImage.fields([
    { name: "primaryImage", maxCount: 1 },
    { name: "secondaryImage", maxCount: 1 },
  ]),
  createAddActivity
)

router.get(
  "/add-activity",
  extractUserFromToken,
  getAllAddActivities
)

router.put(
  "/add-activity/:id",
  extractUserFromToken,
  uploadImage.fields([
    { name: "primaryImage", maxCount: 1 },
    { name: "secondaryImage", maxCount: 1 },
  ]),
  updateAddActivity
)

router.patch(
  "/add-activity/:id/toggle",
  extractUserFromToken,
  toggleAddActivityStatus
)

// about us image
router.post(
  "/about-us-image",
  extractUserFromToken,
  uploadImage.single("image"),
  createAboutUsImage
)

router.get(
  "/about-us-image",
  extractUserFromToken,
  getAboutUsImage
)

router.delete(
  "/about-us-image/:id",
  extractUserFromToken,
  deleteAboutUsImage
)
// promotion image
router.post(
  "/promotion-image",
  extractUserFromToken,
  uploadImage.single("image"),
  createPromotionImage
)

router.get(
  "/promotion-image",
  extractUserFromToken,
  getPromotionImage
)

router.delete(
  "/promotion-image/:id",
  extractUserFromToken,
  deletePromotionImage
)
// question answer
router.post("/question-answer", extractUserFromToken, createQuestionAnswer)

router.get("/question-answer", extractUserFromToken, getAllQuestionAnswers)

router.put("/question-answer/:id", extractUserFromToken, updateQuestionAnswer)

router.patch(
  "/question-answer/:id/toggle",
  extractUserFromToken,
  toggleQuestionAnswerStatus
)

router.delete(
  "/question-answer/:id",
  extractUserFromToken,
  deleteQuestionAnswer
)

// schedule
router.post("/schedule", extractUserFromToken, createSchedule)

router.get("/schedule", extractUserFromToken, getAllSchedules)

router.put("/schedule/:id", extractUserFromToken, updateSchedule)
// enquiry leads
router.get(
  "/enquiries/submit",
  extractUserFromToken,
  getSubmitInquiryLeads
)

router.get(
  "/enquiries/whatsapp",
  extractUserFromToken,
  getWhatsappInquiryLeads
)

router.get(
  "/enquiries/slot-booking",
  extractUserFromToken,
  getSlotBookingInquiryLeads
)

// clients
router.get(
  "/clients",
  extractUserFromToken,
  getAllClientsForAdmin
)

router.patch(
  "/clients/:id/toggle-block",
  extractUserFromToken,
  toggleClientBlockedStatus
)
export default router