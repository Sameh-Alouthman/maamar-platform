import mongoose from "mongoose";

const requestSchema = new mongoose.Schema(
  {
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    propertyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property",
      required: function () {
        return this.requestType !== "create";
      },
    },
    requestType: {
      type: String,
      enum: ["create", "update", "delete"],
      required: true,
    },
    details: { type: mongoose.Schema.Types.Mixed, required: true },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    ticketNumber: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("PropertyRequest", requestSchema);
