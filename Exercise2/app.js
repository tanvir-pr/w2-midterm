const express = require("express");
const mongoose = require("mongoose");
const userRoutes = require("./routes/userRoutes");

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://127.0.0.1:27017/rest")
  .then(() => console.log("MongoDB connected (rest)"))
  .catch(err => console.error(err));

app.use("/user", userRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Users REST API running" });
});

app.listen(PORT, () => {
  console.log(`REST Server: http://localhost:${PORT}`);
});
