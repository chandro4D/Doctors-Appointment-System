const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
  {
    patientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    doctorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Doctor",
      required: true,
    },

    appointmentDate: {
      type: String,
      required: true,
    },

    appointmentTime: {
      type: String,
      required: true,
    },

    serialNumber: {
      type: Number,
      min: 1,
    },

    reason: {
      type: String,
      default: "",
      trim: true,
    },

    fee: {
      type: Number,
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  },
);

// No duplicate serial for the same doctor and date
appointmentSchema.index(
  { doctorId: 1, appointmentDate: 1, serialNumber: 1 },
  {
    unique: true,
    partialFilterExpression: { serialNumber: { $exists: true } },
  },
);

module.exports = mongoose.model("Appointment", appointmentSchema);