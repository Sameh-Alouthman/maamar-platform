import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    // providerId: {
    //   type: mongoose.Schema.Types.ObjectId,
    //   ref: "User",
    //   required: true,
    // },
    serviceType: {
      type: String,
      enum: [
        "painting",
        "metalwork",
        "carpentry",
        "plumbing",
        "electricity",
        "other",
      ],
      required: true,
    },
    description: { type: String, required: true },
    // price: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Service", serviceSchema);
