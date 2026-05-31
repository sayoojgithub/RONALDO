import mongoose from "mongoose"

const slotBookingInquiryLeadSchema = new mongoose.Schema(
  {
    contactName: {
      type: String,
      required: true,
      trim: true,
    },
    contactEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    contactPhone: {
      type: String,
      required: true,
      trim: true,
    },

    brandName: {
      type: String,
      required: true,
      trim: true,
    },
    businessType: {
      type: String,
      required: true,
      trim: true,
    },
    targetAudienceType: {
      type: String,
      required: true,
      trim: true,
    },

    audienceGroups: {
      type: [String],
      default: [],
    },
    goals: {
      type: [String],
      default: [],
    },
    brandStage: {
      type: String,
      default: "",
      trim: true,
    },
    budgetRange: {
      type: String,
      default: "",
      trim: true,
    },
    preferredActivities: {
      type: [String],
      default: [],
    },
    preferredDestinations: {
      type: [String],
      default: [],
    },

    bookingMonthNumber: {
      type: Number,
      required: true,
    },
    bookingMonthLabel: {
      type: String,
      required: true,
      trim: true,
    },
    bookingYear: {
      type: Number,
      required: true,
    },
    bookingDay: {
      type: Number,
      required: true,
    },
    bookingDate: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Cancelled"],
      default: "Pending",
    },
    sourceType: {
      type: String,
      default: "Book Slot",
    },
  },
  { timestamps: true }
)

export default mongoose.model("SlotBookingInquiryLead", slotBookingInquiryLeadSchema)