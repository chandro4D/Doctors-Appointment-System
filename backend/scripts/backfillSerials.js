// NEW FILE: backend/scripts/backfillSerials.js
// Gives serial numbers to appointments booked before this feature.
// Run once from the backend folder: node scripts/backfillSerials.js
const path = require("path");
// Load backend/.env no matter which folder the script is run from
require("dotenv").config({ path: path.join(__dirname, "../.env") });
const mongoose = require("mongoose");
const Appointment = require("../models/Appointment");
const getNextSerial = require("../utils/getNextSerial");

const run = async () => {
  // Must match the variable name in your .env file
  const uri = process.env.MONGO_URI || process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MongoDB connection string not found in backend/.env");
  }

  await mongoose.connect(uri);

  const oldAppointments = await Appointment.find({
    serialNumber: { $exists: false },
  })
    .sort({ createdAt: 1, _id: 1 }) // oldest booking gets the lowest number
    .lean();

  for (const item of oldAppointments) {
    const serialNumber = await getNextSerial(
      item.doctorId,
      item.appointmentDate,
    );
    await Appointment.updateOne({ _id: item._id }, { $set: { serialNumber } });
  }

  console.log(`Updated ${oldAppointments.length} appointments`);
};

run()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
