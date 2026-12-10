const express = require("express");
const connectDB = require("./config/db");
const personRoutes = require("./routes/personRoutes");

const app = express();
const PORT = 8000;

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

connectDB();
app.use("/", personRoutes);

app.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}`);
});
