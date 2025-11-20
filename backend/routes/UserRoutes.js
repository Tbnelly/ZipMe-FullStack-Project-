// routes/userRoutes.js
const router = require("express").Router();
const auth = require("../middlewares/validateuser");
const { updateProfile } = require("../controllers/UserController");
const User = require("../models/UserModel");

// Get current user info (protected)
router.get("/me", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update user profile (protected)
router.put("/profile", auth, updateProfile);

// Get user by username (public)
router.get("/:username", async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username })
      .select("-password");
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      firstName: user.firstName,
      lastName: user.lastName,
      username: user.username,
      profile: user.profile
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;