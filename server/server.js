import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import authRoute from "./routes/authRoute.js";
import doctorRoutes from "./routes/doctorRoutes.js";

dotenv.config();
console.log(process.env.MONGO_URI);
const app = express();

// middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoute);
app.use("/api/doctors", doctorRoutes);
// test route
app.get("/", (req, res) => {
  res.send("Doctor Appointment API Running");
});

// mongodb connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((err) => console.log(err));
