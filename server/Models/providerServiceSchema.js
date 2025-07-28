import mongoose from "mongoose";

const providerServiceSchema = new mongoose.Schema({
  providerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  serviceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Service",
    required: true,
  },
  price: Number,
  notes: String,
});
export default mongoose.model("ProviderService", providerServiceSchema);
