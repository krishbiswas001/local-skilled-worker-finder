import express from "express";
import connectDB from "./config/database.js";
import HANDLERS from "./handlers/index.js";
import errorMiddleware from "./middlewares/error.js";
import { authMiddleware } from "./middlewares/auth.js";

const app = express();
const PORT = process.env.PORT;

connectDB();

// 1. Read JSON bodies
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ data: "Local Skilled Worker Finder API is running" });
});

// 2. Check the token on everything below
app.use(authMiddleware);

// 3. Routes
app.use("/", HANDLERS);

// 4. Errors must be last
app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log("Server is running on port " + PORT);
});
