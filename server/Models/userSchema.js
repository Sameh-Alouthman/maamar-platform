import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: {
      type: String,
      unique: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "صيغة البريد الإلكتروني غير صحيحة"],
      required: true,
    },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["client", "seller", "serviceProvider", "admin"],
      default: "client",
      required: true,
    },
    phone: {
      type: String,
      required: true,
      match: [/^(?:\+9639|09)\d{8}$/, "رقم الهاتف غير صالح"],
    },
    // address: { type: String },
    avatar: { type: String, default: "" },
    restCode: { type: String},
    restCodeExpiry: { type: Number },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
