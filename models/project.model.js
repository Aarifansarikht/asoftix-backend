import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    projectType: {
      type: String,
      enum: ["web", "mobile"],
      required: true,
      default: "mobile",
    },
position: {
  type: Number,
  default: 0, // lower number = higher priority
  index: true,
},

    title: {
      type: String,
      required: true,
      trim: true,
    },

    clientName: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
    },

    liveLink: {
      type: String,
    },

    description: {
      type: String,
      required: true,
    },

    techStack: {
      type: [String],
      required: true,
    },

    coverImage: {
      type: String,
      required: true,
    },

    screenshots: {
      type: [String],
      validate: [
        (arr) => arr.length <= 10,
        "Maximum 10 screenshots allowed",
      ],
    },
  },
  { timestamps: true, versionKey: false }
);

export const Projects =
  mongoose.models.Projects ||
  mongoose.model("Projects", projectSchema);
