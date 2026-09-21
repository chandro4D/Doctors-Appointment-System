const express = require("express");

const {
  createAppointment,
  getMyAppointments,
  getAllAppointments,
  updateAppointmentStatus,
  cancelMyAppointment,
  getBookedSlots,
} = require("../controllers/appointmentController");

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const router = express.Router();

// Patient
router.post("/", protect, createAppointment);

router.get("/my", protect, getMyAppointments);

router.delete("/:id", protect, cancelMyAppointment);
router.get("/available/:doctorId", protect, getBookedSlots);
// Admin
router.get("/", protect, adminOnly, getAllAppointments);

router.patch("/:id/status", protect, adminOnly, updateAppointmentStatus);

module.exports = router;
