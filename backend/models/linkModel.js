const mongoose = require("mongoose");



const linkSchema = new mongoose.Schema({
    title: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    url: { type: String, required: true },
    content: { type: String, required: true },
    image: { type: String, required: true }

}, {timestamps: true})  // Auto-set timestamp;

const Link = mongoose.model("link", linkSchema);

module.exports = Link;