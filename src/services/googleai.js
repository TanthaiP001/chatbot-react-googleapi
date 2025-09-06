import axios from "axios";

const API_KEY = process.env.VITE_GOOGLE_API_KEY;
const API_ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

export const sendMessage = async (message) => {
  try {
    const response = await axios.post(
      API_ENDPOINT,
      {
        contents: [
          {
            parts: [
              {
                text: message,
              },
            ],
          },
        ],
      },
      {
        headers: {
          "Content-Type": "application/json",
          "X-goog-api-key": API_KEY,
        },
      }
    );

    // Extract the response text from the Gemini API response
    const generatedText = response.data.candidates[0].content.parts[0].text;
    return generatedText;
  } catch (error) {
    console.error("Error calling Google AI API:", error);
    if (error.response) {
      console.error("API Response:", error.response.data);
    }
    throw new Error("Failed to get response from AI");
  }
};
