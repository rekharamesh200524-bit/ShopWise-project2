import mongoose from "mongoose";

const shopSchema = new mongoose.Schema({
  name: String,
  location: String,
  offer: String,
  items: [
    {
      name: String,
      price: Number
    }
  ]
});

export default mongoose.model("Shop", shopSchema);
