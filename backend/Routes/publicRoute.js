import express from "express"
import {
  getPublicHomeData,
  getPublicCompleteDetail,
   getPublicInquiryMeta,
  createInquiryLead,
   createSubmitInquiryLead,
  createWhatsappInquiryLead,
  createSlotBookingInquiryLead,
} from "../Controllers/publicController.js"
import {
  signupClient,
  verifyClientOtp,
  loginClient,
  logoutClient,
} from "../Controllers/publicAuthController.js"
import { createClientBooking } from "../Controllers/clientBookingController.js"
import { extractUserFromToken } from "../middleware/authMiddleware.js"
const router = express.Router()

router.get("/home", getPublicHomeData)
router.get("/complete-detail/:id", getPublicCompleteDetail)
router.get("/inquiry-meta", getPublicInquiryMeta)
router.post("/inquiry", createInquiryLead)
router.post("/inquiry/submit", createSubmitInquiryLead)
router.post("/inquiry/whatsapp", createWhatsappInquiryLead)
router.post("/inquiry/book-slot", createSlotBookingInquiryLead)



router.post("/signup", signupClient)
router.post("/verify-otp", verifyClientOtp)
router.post("/login", loginClient)
router.post("/logout", logoutClient)

router.post("/booking", extractUserFromToken, createClientBooking)
export default router