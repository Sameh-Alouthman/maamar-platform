import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    location: { type: String, required: true },
    category: {
      type: String,
      enum: ["apartment", "villa", "commercial", "land"],
      required: true,
    },
    type: { type: String, enum: ["sale", "rent"], required: true },
    images: { type: [String], default: [] },
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "approved"],
      default: "pending",
    },
    details: {
      area: { type: Number },
      rooms: { type: Number },
      bathrooms: { type: Number },
      furnished: { type: Boolean, default: false },
      amenities: { type: [String], default: [] },
      additional: { type: [String], default: [] },
      age: { type: Number },
      directions: { type: String },
      floor: { type: String },
    },
  },
  { timestamps: true }
);

export default mongoose.model("Property", propertySchema);
