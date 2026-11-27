// models/Item.js
const mongoose = require("mongoose");

const ItemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  category: { type: String, enum: ["Lost", "Found"], required: true },
  location: String,
  contact: String,
  status: { type: String, enum: ["Active", "Returned"], default: "Active" },
  userId: { type: String, required: true },
  isPublic: { type: Boolean, default: true } // NEW: public visibility
}, { timestamps: true });

module.exports = mongoose.model("Item", ItemSchema);