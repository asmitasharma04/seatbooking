const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");

// In-memory store (replace with DB later)
let bookings = [];

// Get available seats for a date
router.get("/available", auth, (req, res) => {
  const { date } = req.query;
  if (!date) return res.status(400).json({ msg: "Date is required" });

  const totalSeats = 50;
  const bookedSeats = bookings
    .filter(b => b.date === date)
    .map(b => b.seat);

  const availableSeats = [];
  for (let i = 1; i <= totalSeats; i++) {
    if (!bookedSeats.includes(i)) availableSeats.push(i);
  }

  res.json({ date, availableSeats });
});

// Book a seat
router.post("/book", auth, (req, res) => {
  const { seat, date, batch, type } = req.body;
  if (!seat || !date || !batch || !type)
    return res.status(400).json({ msg: "All fields are required" });

  const exists = bookings.find(b => b.seat === seat && b.date === date);
  if (exists) return res.status(400).json({ msg: "Seat already booked" });

  bookings.push({
    seat,
    date,
    batch,
    type,
    userId: req.user._id,
    userName: req.user.name
  });

  res.json({ msg: "Seat booked successfully" });
});

// Release a seat
router.post("/release", auth, async (req, res) => {
  const { seat, date, makeAvailableForFloater } = req.body;
  const userId = req.user._id;
  // Remove the booking for this user and date
  bookings = bookings.filter(b => !(b.seat === seat && b.date === date && b.userId.toString() === userId.toString()));
  // If designated seat is released and makeAvailableForFloater is true, mark it as available for floater users
  if (makeAvailableForFloater) {
    // Optionally, you can log or handle this info for analytics or special UI
    // The seat is now available for floater booking (handled by available seats logic)
  }
  res.json({ msg: "Seat released and available for floater users" });
});

// Get user's bookings for a date
router.get("/my", auth, (req, res) => {
  const { date } = req.query;
  if (!date) return res.status(400).json({ msg: "Date is required" });
  // Only return bookings for this user and date
  const userBookings = bookings.filter(b => b.date === date && b.userId && b.userId.toString() === req.user._id.toString());
  res.json(userBookings);
});

// Get all bookings (for admin/debugging)
router.get("/", auth, (req, res) => {
  res.json(bookings);
});

module.exports = router;