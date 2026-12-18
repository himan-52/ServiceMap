
const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Service name is required"],
      trim: true,
      maxlength: [60, "Service name cannot exceed 60 characters"],
      unique: true,
    },

    description: {
      type: String,
      trim: true,
      default: "",
      maxlength: [250, "Description cannot exceed 250 characters"],
    },

    dependsOn: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Service",
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Service", serviceSchema);
