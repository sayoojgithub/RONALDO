import mongoose from "mongoose"

const promotionImageSchema = new mongoose.Schema(
  {
    imageUrl: {
      type: String,
      required: true,
      trim: true,
    },
    r2Key: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
)

const PromotionImage = mongoose.model("PromotionImage", promotionImageSchema)

export default PromotionImage