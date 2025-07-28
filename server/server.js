import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

// import authRoutes from "./Middleware/auth.js";
import propertiesRoutes from "./Routes/propertyRoute.js";
import servicesRoutes from "./Routes/serviceRoute.js";
import requestsRoutes from "./Routes/requestsRoute.js";
import userRoutes from "./Routes/userRoute.js"
import propertyRequestsRoutes from "./Routes/propertyRequestRoute.js"

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.DBURL)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("❌ Database connection error:", err.message));

// app.use("/api/auth", authRoutes);
app.use("/properties", propertiesRoutes);
app.use("/services", servicesRoutes);
app.use("/requests", requestsRoutes);
app.use("/user", userRoutes);
app.use("/property/requests", propertyRequestsRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
