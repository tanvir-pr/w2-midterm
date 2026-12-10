const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/midterm");
    console.log("MongoDB connected (midterm)");
  } catch (err) {
    console.error(err);
  }
}
module.exports = connectDB;
