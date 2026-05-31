import mongoose from "mongoose"

const inquiryLeadSchema = new mongoose.Schema(
  {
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
      default: null,
    },

    bookingMonthLabel: {
      type: String,
      default: "",
      trim: true,
    },

    bookingDate: {
      type: Number,
      default: null,
    },

    skippedBooking: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
)

const InquiryLead = mongoose.model("InquiryLead", inquiryLeadSchema)

export default InquiryLead