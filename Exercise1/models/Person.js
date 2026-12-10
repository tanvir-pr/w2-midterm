const mongoose = require("mongoose");

const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  city: { type: String, required: true },
  height: { type: Number, required: true },
  weight: { type: Number, required: true }
}, {
  collection: "persons",
  versionKey: false
});

module.exports = mongoose.model("Person", personSchema);
