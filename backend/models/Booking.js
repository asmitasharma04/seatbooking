const router = require("express").Router();
const Booking = require("../models/Booking");
const User = require("../models/User");

// Get available seats
router.get("/available", async (req, res) => {
  const { date } = req.query;
  const allBookings = await Booking.find({ date });
  const bookedSeats = allBookings.map(b => b.seat);
  const totalSeats = Array.from({length:50}, (_, i) => i+1);
  const availableSeats = totalSeats.filter(s => !bookedSeats.includes(s));
  res.json(availableSeats);
});

// Book a seat
router.post("/book", async (req, res) => {
  try {
    const { userId, seat, date, batch, type } = req.body;

    // check if already booked
    const exists = await Booking.findOne({ seat, date });
    if (exists) return res.status(400).json({ msg: "Seat already booked" });

    const booking = await Booking.create({ userId, seat, date, batch, type });
    res.json({ msg: "Seat booked", booking });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Release a seat
router.post("/release", async (req, res) => {
  try {
    const { userId, seat, date } = req.body;
    await Booking.deleteOne({ userId, seat, date });
    res.json({ msg: "Seat released" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;