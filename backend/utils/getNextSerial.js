// NEW FILE: backend/utils/getNextSerial.js
const AppointmentCounter = require("../models/AppointmentCounter");

// $inc is atomic, so two patients booking at the same moment
// can never receive the same number.
const getNextSerial = async (doctorId, appointmentDate) => {
  const counter = await AppointmentCounter.findOneAndUpdate(
    { doctorId, appointmentDate },
    { $inc: { seq: 1 } },
    { returnDocument: "after", upsert: true },
  );

  return counter.seq;
};

module.exports = getNextSerial;
