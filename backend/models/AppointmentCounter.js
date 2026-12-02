// NEW FILE: backend/models/AppointmentCounter.js
// Keeps the last serial number issued for one doctor on one date.
const mongoose = require("mongoose");

const appointmentCounterSchema = new mongoose.Schema({
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Doctor",
    required: true,
  },
  appointmentDate: { type: String, required: true }, // YYYY-MM-DD
  seq: { type: Number, default: 0 },
});

// Only one counter per doctor per date
appointmentCounterSchema.index(
  { doctorId: 1, appointmentDate: 1 },
  { unique: true },
);

module.exports = mongoose.model("AppointmentCounter", appointmentCounterSchema);
