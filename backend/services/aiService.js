import axios from "axios";

export const generateAIResponse = async (profile, message) => {
  try {
    const prompt = `
Student Profile:
Skills: ${profile?.skills}
Interests: ${profile?.interests}

Question: ${message}
`;

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
      },
      {
        headers: {
          Authorization: "Bearer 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",
        },
      }
    );

    return response.data.choices[0].message.content;
  } catch (err) {
    console.log(err);
    return "AI unavailable";
  }
};