// backend/controllers/chatController.js
import Chat from "../models/Chat.js";
import StudentProfile from "../models/StudentProfile.js";
import { generateAIResponse } from "../services/aiService.js";

export const sendMessage = async (req, res) => {
  const { message } = req.body;

  try {
    const userId = req.user._id;

    const profile = await StudentProfile.findOne({ userId });

    let chat = await Chat.findOne({ userId });

    if (!chat) {
      chat = await Chat.create({ userId, messages: [] });
    }

    // Add user message
    chat.messages.push({ role: "user", text: message });

    // Get AI response
    const aiResponse = await generateAIResponse(
      profile,
      message,
      chat.messages
    );

    // Add AI response
    chat.messages.push({ role: "bot", text: aiResponse });

    await chat.save();

    res.json(chat.messages);
  } catch (err) {
    res.status(500).json({ message: "Chat error" });
  }
};

export const getChat = async (req, res) => {
  const chat = await Chat.findOne({ userId: req.user._id });
  res.json(chat?.messages || []);
};