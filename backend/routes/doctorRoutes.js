const express = require("express");

const {
  getDoctors,
  getDoctorById,
  createDoctor,
  updateDoctor,
  deleteDoctor,
} = require("../controllers/doctorController");

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const router = express.Router();

// Public
router.get("/", getDoctors);

router.get("/:id", getDoctorById);

// Admin only
router.post("/", protect, adminOnly, createDoctor);

router.put("/:id", protect, adminOnly, updateDoctor);

router.delete("/:id", protect, adminOnly, deleteDoctor);

module.exports = router;
