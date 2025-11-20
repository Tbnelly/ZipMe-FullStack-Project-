// controllers/LinkController.js
const Link = require("../models/linkModel");

exports.addLink = async (req, res) => {
  try {
    const { title, url, content, image } = req.body;

    // Validate required fields
    if (!title || !url || !content || !image) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const link = await Link.create({
      title,
      url,
      content,
      image,
      userId: req.user.id
    });

    res.status(201).json(link);
  } catch (error) {
    console.error("Add link error:", error);
    res.status(400).json({ error: error.message });
  }
};

exports.getUserLinks = async (req, res) => {
  try {
    const links = await Link.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(links);
  } catch (error) {
    console.error("Get links error:", error);
    res.status(500).json({ error: error.message });
  }
};

exports.updateLink = async (req, res) => {
  try {
    const { title, url, content, image } = req.body;
    
    const link = await Link.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { title, url, content, image },
      { new: true }
    );

    if (!link) {
      return res.status(404).json({ error: "Link not found" });
    }

    res.json(link);
  } catch (error) {
    console.error("Update link error:", error);
    res.status(400).json({ error: error.message });
  }
};

exports.deleteLink = async (req, res) => {
  try {
    const link = await Link.findOneAndDelete({ 
      _id: req.params.id, 
      userId: req.user.id 
    });

    if (!link) {
      return res.status(404).json({ error: "Link not found" });
    }

    res.json({ message: "Link deleted successfully" });
  } catch (error) {
    console.error("Delete link error:", error);
    res.status(500).json({ error: error.message });
  }
};