const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.askAI = async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt) {
            return res.status(400).json({ message: "Prompt is required" });
        }

        // FLASH agar 404 de raha hai, toh yahan "gemini-pro" likh kar dekhein
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        const result = await model.generateContent(prompt);
        const response = result.response;
        const text = response.text();

        res.status(200).json({ output: text });

    } catch (error) {
        console.error("AI ERROR:", error.message);
        res.status(500).json({ message: "AI response failed", error: error.message });
    }
};