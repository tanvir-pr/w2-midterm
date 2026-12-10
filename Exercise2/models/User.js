const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  height: { type: Number, required: true },
  weight: { type: Number, required: true }
}, {
  collection: "users",
  versionKey: false
});

module.exports = mongoose.model("User", userSchema);
