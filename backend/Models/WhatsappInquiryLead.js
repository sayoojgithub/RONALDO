import mongoose from "mongoose"

const whatsappInquiryLeadSchema = new mongoose.Schema(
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

    whatsappNumber: {
      type: String,
      default: "",
      trim: true,
    },
    whatsappOpened: {
      type: Boolean,
      default: true,
    },
    sourceType: {
      type: String,
      default: "WhatsApp Enquiry",
    },
  },
  { timestamps: true }
)

export default mongoose.model("WhatsappInquiryLead", whatsappInquiryLeadSchema)