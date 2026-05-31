import mongoose from "mongoose"

const aboutUsImageSchema = new mongoose.Schema(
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

const AboutUsImage = mongoose.model("AboutUsImage", aboutUsImageSchema)

export default AboutUsImage