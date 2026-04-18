// backend/controllers/profileController.js
import StudentProfile from "../models/StudentProfile.js";

export const createOrUpdateProfile = async (req, res) => {
  const { tenthScore, twelfthScore, interests, skills } = req.body;

  try {
    const profile = await StudentProfile.findOneAndUpdate(
      { userId: req.user._id },
      { tenthScore, twelfthScore, interests, skills },
      { new: true, upsert: true }
    );

    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getProfile = async (req, res) => {
  try {
    const profile = await StudentProfile.findOne({ userId: req.user._id });
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
