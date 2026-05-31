import mongoose from "mongoose"

const scheduleSchema = new mongoose.Schema(
  {
    year: {
      type: Number,
      required: true,
    },
    monthNumber: {
      type: Number,
      required: true,
      min: 1,
      max: 12,
    },
    monthLabel: {
      type: String,
      required: true,
      trim: true,
    },
    dates: {
      type: [Number],
      default: [],
    },
  },
  { timestamps: true }
)

scheduleSchema.index({ year: 1, monthNumber: 1 }, { unique: true })

const Schedule = mongoose.model("Schedule", scheduleSchema)

export default Schedule