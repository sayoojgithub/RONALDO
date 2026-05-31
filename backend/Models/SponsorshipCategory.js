import mongoose from "mongoose"

const sponsorshipCategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
)

const SponsorshipCategory = mongoose.model(
  "SponsorshipCategory",
  sponsorshipCategorySchema
)

export default SponsorshipCategory