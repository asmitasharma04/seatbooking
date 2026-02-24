const mongoose = require("mongoose");

const holidaySchema = new mongoose.Schema({
  date: String
});

module.exports = mongoose.model("Holiday", holidaySchema);