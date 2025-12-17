import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// debug helper
app.use((req, res, next) => {
  console.log(
    req.path,
    req.method,
    req.body,
    req.url,
    new Date().toDateString()
  );
  next();
});

app.use("/", (req, res) => {
  res.send("API is running....");
});

const PORT = process.env.PORT || 6000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  connectDB();
});
