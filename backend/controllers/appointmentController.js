const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");
const getNextSerial = require("../utils/getNextSerial");

// ===============================
// Create Appointment
// ===============================
const createAppointment = async (req, res) => {
  try {
    const { doctorId, appointmentDate, appointmentTime, reason } = req.body;

    // -------------------------------
    // Validate input
    // -------------------------------
    if (!doctorId || !appointmentDate || !appointmentTime) {
      return res.status(400).json({
        message: "Doctor, date and time are required",
      });
    }

    // -------------------------------
    // Check doctor
    // -------------------------------
    const doctor = await Doctor.findById(doctorId);

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found",
      });
    }

    // -------------------------------
    // Check if slot already booked
    // -------------------------------
    const existingAppointment = await Appointment.findOne({
      doctorId,
      appointmentDate,
      appointmentTime,
      status: {
        $in: ["pending", "confirmed"],
      },
    });

    if (existingAppointment) {
      return res.status(409).json({
        message: "This appointment slot is already booked",
      });
    }

    // -------------------------------
    // Get serial number (per doctor, per date)
    // -------------------------------
    const serialNumber = await getNextSerial(doctorId, appointmentDate);

    // -------------------------------
    // Create appointment
    // -------------------------------
    const appointment = await Appointment.create({
      patientId: req.user.id,
      doctorId,
      appointmentDate,
      appointmentTime,
      serialNumber,
      reason,
      fee: doctor.fee,
      status: "pending",
    });

    const populatedAppointment = await Appointment.findById(appointment._id)
      .populate("doctorId", "name specialization fee image")
      .populate("patientId", "name email");

    res.status(201).json({
      message: `Appointment booked. Your serial number is ${serialNumber}`,
      appointment: populatedAppointment,
    });
  } catch (error) {
    console.error("Create appointment error:", error);

    res.status(500).json({
      message: "Failed to create appointment",
    });
  }
};

// ===============================
// Get My Appointments
// ===============================
const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      patientId: req.user.id,
    })
      .populate(
        "doctorId",
        "name specialization qualification fee image chamber",
      )
      .sort({
        appointmentDate: 1,
        appointmentTime: 1,
      });

    res.status(200).json(appointments);
  } catch (error) {
    console.error("Get my appointments error:", error);

    res.status(500).json({
      message: "Failed to get appointments",
    });
  }
};

// ===============================
// Get All Appointments - Admin
// ===============================
const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("doctorId", "name specialization qualification fee image")
      .populate("patientId", "name email")
      .sort({
        appointmentDate: 1,
        appointmentTime: 1,
      });

    res.status(200).json(appointments);
  } catch (error) {
    console.error("Get all appointments error:", error);

    res.status(500).json({
      message: "Failed to get appointments",
    });
  }
};

// ===============================
// Update Appointment Status - Admin
// ===============================
const updateAppointmentStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = ["pending", "confirmed", "cancelled"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid appointment status",
      });
    }

    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    appointment.status = status;

    await appointment.save();

    const updatedAppointment = await Appointment.findById(appointment._id)
      .populate("doctorId", "name specialization qualification fee image")
      .populate("patientId", "name email");

    res.status(200).json({
      message: `Appointment ${status} successfully`,
      appointment: updatedAppointment,
    });
  } catch (error) {
    console.error("Update appointment status error:", error);

    res.status(500).json({
      message: "Failed to update appointment status",
    });
  }
};

// ===============================
// Cancel My Appointment
// ===============================
const cancelMyAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findOne({
      _id: req.params.id,
      patientId: req.user.id,
    });

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    if (appointment.status === "cancelled") {
      return res.status(400).json({
        message: "Appointment is already cancelled",
      });
    }

    appointment.status = "cancelled";

    await appointment.save();

    res.status(200).json({
      message: "Appointment cancelled successfully",
      appointment,
    });
  } catch (error) {
    console.error("Cancel appointment error:", error);

    res.status(500).json({
      message: "Failed to cancel appointment",
    });
  }
};

// ===============================
// Get Booked Slots for a Doctor
// ===============================
const getBookedSlots = async (req, res) => {
  try {
    const { doctorId } = req.params;
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({
        message: "Date is required",
      });
    }

    const appointments = await Appointment.find({
      doctorId,
      appointmentDate: date,
      status: {
        $in: ["pending", "confirmed"],
      },
    }).select("appointmentTime");

    const bookedSlots = appointments.map(
      (appointment) => appointment.appointmentTime,
    );

    res.status(200).json({
      bookedSlots,
    });
  } catch (error) {
    console.error("Get booked slots error:", error);

    res.status(500).json({
      message: "Failed to get booked slots",
    });
  }
};

module.exports = {
  createAppointment,
  getMyAppointments,
  getAllAppointments,
  updateAppointmentStatus,
  cancelMyAppointment,
  getBookedSlots,
};
