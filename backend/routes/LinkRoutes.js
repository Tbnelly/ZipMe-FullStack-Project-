// routes/linkRoutes.js
const router = require("express").Router();
const auth = require("../middlewares/validateuser");
const { addLink, getUserLinks, updateLink, deleteLink } = require("../controllers/LinkController");
const Link = require("../models/linkModel");
const User = require("../models/UserModel");

// Protected routes (require authentication)
router.post("/", auth, addLink);
router.get("/", auth, getUserLinks);
router.put("/:id", auth, updateLink);
router.delete("/:id", auth, deleteLink);

// Public route - Get links by username (no auth required)
router.get("/user/:username", async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username });
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const links = await Link.find({ userId: user._id }).sort({ createdAt: -1 });
    res.json(links);
  } catch (error) {
    console.error("Error fetching user links:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;