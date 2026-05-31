import mongoose from "mongoose"

const deliverableSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
      trim: true,
    },
    quantity: {
      type: Number,
      required: true,
    },
  },
  { _id: false }
)

const sponsorshipOpportunitySchema = new mongoose.Schema(
  {
    heading: {
      type: String,
      required: true,
      trim: true,
    },
    primaryDescription: {
      type: String,
      required: true,
      trim: true,
    },
    secondaryDescription: {
      type: String,
      required: true,
      trim: true,
    },
    deliverables: {
      type: [deliverableSchema],
      default: [],
    },
    totalAmount: {
      type: Number,
      required: true,
    },
  },
  { _id: false }
)

const addActivitySchema = new mongoose.Schema(
  {
    activity: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Activity",
      required: true,
    },
    primaryImage: {
      type: String,
      required: true,
      trim: true,
    },
    primaryImageR2Key: {
      type: String,
      required: true,
      trim: true,
    },
    secondaryImage: {
      type: String,
      required: true,
      trim: true,
    },
    secondaryImageR2Key: {
      type: String,
      required: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    destination: {
      type: String,
      required: true,
      trim: true,
    },
    date: {
      type: Date,
      required: true,
    },
    time: {
      type: String,
      required: true,
      trim: true,
    },
    sponsorshipCategories: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SponsorshipCategory",
      },
    ],
    description: {
      type: String,
      required: true,
      trim: true,
    },
    ageRange: {
      from: {
        type: Number,
        required: true,
      },
      to: {
        type: Number,
        required: true,
      },
    },
    footfall: {
      type: Number,
      required: true,
    },
    audiences: {
      type: [String],
      default: [],
    },
    benefits: {
      type: [String],
      default: [],
    },
    sponsorshipOpportunities: {
      type: [sponsorshipOpportunitySchema],
      default: [],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
)

const AddActivity = mongoose.model("AddActivity", addActivitySchema)

export default AddActivity