import express from "express";
import connectDB from "./config/database.js";

const app = express();
const PORT = process.env.PORT;

connectDB();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Local Skilled Worker Finder API is running" });
});

app.listen(PORT, () => {
  console.log("Server is running on port " + PORT);
});