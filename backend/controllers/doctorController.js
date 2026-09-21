const Doctor = require("../models/Doctor");

// ===============================
// Get All Doctors
// ===============================
const getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find().sort({ createdAt: -1 });

    res.status(200).json(doctors);
  } catch (error) {
    console.error("Get doctors error:", error);

    res.status(500).json({
      message: "Failed to get doctors",
    });
  }
};

// ===============================
// Get Doctor By ID
// ===============================
const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found",
      });
    }

    res.status(200).json(doctor);
  } catch (error) {
    console.error("Get doctor error:", error);

    res.status(500).json({
      message: "Failed to get doctor",
    });
  }
};

// ===============================
// Create Doctor
// ===============================
const createDoctor = async (req, res) => {
  try {
    const {
      name,
      specialization,
      qualification,
      experience,
      fee,
      image,
      description,
      chamber,
      availableDays,
      availableTime,
    } = req.body;

    if (
      !name ||
      !specialization ||
      !qualification ||
      experience === undefined ||
      fee === undefined
    ) {
      return res.status(400).json({
        message: "Required doctor information is missing",
      });
    }

    const doctor = await Doctor.create({
      name,
      specialization,
      qualification,
      experience,
      fee,
      image,
      description,
      chamber,
      availableDays,
      availableTime,
    });

    res.status(201).json({
      message: "Doctor created successfully",
      doctor,
    });
  } catch (error) {
    console.error("Create doctor error:", error);

    res.status(500).json({
      message: "Failed to create doctor",
    });
  }
};

// ===============================
// Update Doctor
// ===============================
const updateDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found",
      });
    }

    const updatedDoctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      },
    );

    res.status(200).json({
      message: "Doctor updated successfully",
      doctor: updatedDoctor,
    });
  } catch (error) {
    console.error("Update doctor error:", error);

    res.status(500).json({
      message: "Failed to update doctor",
    });
  }
};

// ===============================
// Delete Doctor
// ===============================
const deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({
        message: "Doctor not found",
      });
    }

    await Doctor.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Doctor deleted successfully",
    });
  } catch (error) {
    console.error("Delete doctor error:", error);

    res.status(500).json({
      message: "Failed to delete doctor",
    });
  }
};

module.exports = {
  getDoctors,
  getDoctorById,
  createDoctor,
  updateDoctor,
  deleteDoctor,
};
