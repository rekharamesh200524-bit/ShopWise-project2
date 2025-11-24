import mongoose from "mongoose";

const ShopSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  offer: {
    type: String,
    required: false,
    default: "No Offer"
  }
}, { timestamps: true });

const postModel = mongoose.model("FetchShop", ShopSchema);
export default postModel
