import mongoose from "mongoose";

const clientRequestSchema = new mongoose.Schema(
  {
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    propertyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property",
      required: true,
    },
    message: {
      type: String,
      required: true,
      default: "أنا مهتم بهذا العقار. الرجاء التواصل معي.",
    },
    // contactInfo: {
    //   phone: { type: String },
    //   email: { type: String },
    // },
    status: {
      type: String,
      enum: ["pending", "contacted", "closed"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("ClientRequest", clientRequestSchema);
