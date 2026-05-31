import mongoose from "mongoose"

const videoCarouselSchema = new mongoose.Schema(
  {
    videoUrl: {
      type: String,
      required: true,
      trim: true,
    },
    r2Key: {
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

const VideoCarousel = mongoose.model("VideoCarousel", videoCarouselSchema)

export default VideoCarousel