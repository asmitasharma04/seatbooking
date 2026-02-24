exports.bookSeat = (req, res) => {
  const { seat, date, batch, type } = req.body;
  const userId = req.user.id;  // from authMiddleware

  if (!seat || !date || !batch) {
    return res.status(400).json({ msg: "Missing required fields" });
  }

  // ... your existing validations (allowed day, seat availability)

  let data = readData();

  // Check if user already booked seat on that date? Optional logic

  // Save booking with userId
  data.push({ name: req.user.name, userId, seat, date, batch, type });
  writeData(data);

  res.json({ msg: "Seat booked successfully" });
};

exports.releaseSeat = (req, res) => {
  const { seat, date } = req.body;
  const userId = req.user.id;

  let data = readData();

  // Only remove booking if it belongs to this user
  const newData = data.filter(
    (b) => !(b.seat === seat && b.date === date && b.userId === userId)
  );

  if (newData.length === data.length) {
    return res.status(400).json({ msg: "Booking not found or not yours" });
  }

  writeData(newData);
  res.json({ msg: "Seat released successfully" });
};