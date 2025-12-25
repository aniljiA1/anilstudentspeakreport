require("dotenv").config();
const express = require("express");
const cors = require("cors");
const reportData = require("./data.json");

const app = express();

/* CORS */
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://anilstudentspeakreport.vercel.app",
    ],
    methods: ["GET"],
  })
);

/* Root check */
app.get("/", (req, res) => {
  res.send("✅ Student Report API is running");
});

/* API */
app.get("/api/report", (req, res) => {
  res.json(reportData);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
