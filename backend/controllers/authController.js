const User = require("../models/User");
const jwt = require("jsonwebtoken");

// Register new user
exports.register = async (req, res) => {
  try {
    const { name, email, password, batch, designatedSeat } = req.body;

    // Basic validation
    if (!name || !email || !password || !batch) {
      return res.status(400).json({ msg: "Please fill all required fields" });
    }

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ msg: "User already exists" });
    }

    // Create user (password hashing handled by schema pre-save hook)
    const user = new User({ name, email, password, batch, designatedSeat });
    await user.save();

    // Create JWT token
    const token = jwt.sign(
      { id: user._id, name: user.name, email: user.email, batch: user.batch },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email, batch: user.batch } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// Login user
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate
    if (!email || !password) {
      return res.status(400).json({ msg: "Please provide email and password" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    // Generate token
    const token = jwt.sign(
      { id: user._id, name: user.name, email: user.email, batch: user.batch },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token, user: { id: user._id, name: user.name, email: user.email, batch: user.batch } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};