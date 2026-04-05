const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./connection'); // Aapki file ka sahi path
const Level = require('./model/levelmodel'); // Model ka sahi path

dotenv.config();

const levelsData = [
    {
        levelNumber: 1,
        title: "Zero-Shot Prompting",
        description: "Direct instructions dena seekhein bina kisi example ke.",
        content: [
            {
                topicTitle: "Zero-Shot Kya Hai?",
                text: "Jab hum AI ko bina kisi context ya example ke seedha task dete hain, use Zero-shot kehte hain.",
                examplePrompt: "Write a 50-word story about a robot who loves chai.",
                aiResponseExample: "Once there was a robot named Chai-Bot..."
            }
        ],
        practiceTask: {
            instruction: "AI se kaho ki wo 'JavaScript' ko 1 line mein define kare.",
            hint: "Directly ask: Define JavaScript in one line.",
            expectedKeywords: ["programming", "language", "web"]
        },
        questions: [
            {
                questionText: "Zero-shot prompting mein hum kitne examples dete hain?",
                options: ["Zero (Direct instruction)", "Kam se kam ek", "Das se zyada"],
                correctOptionIndex: 0
            }
        ]
    },
    {
        levelNumber: 2,
        title: "Persona Prompting",
        description: "AI ko ek specific role (Expert, Teacher, etc.) assign karke output customize karein.",
        content: [
            {
                topicTitle: "Role Playing with AI",
                text: "AI ka behavior badalne ke liye hum use ek persona dete hain, jaise 'Act as a Senior Developer'.",
                examplePrompt: "Act as a fitness coach and suggest a 1-minute morning stretch.",
                aiResponseExample: "Alright champ! Let's start with a deep overhead stretch..."
            }
        ],
        practiceTask: {
            instruction: "AI ko 'History Teacher' banakar Akbar ke baare mein puchiye.",
            hint: "Start with: You are a History Teacher. Tell me about Akbar.",
            expectedKeywords: ["Akbar", "History", "King"]
        },
        questions: [
            {
                questionText: "Persona prompting se main fayda kya hota hai?",
                options: ["AI ki speed badhti hai", "Output ka tone aur perspective change hota hai", "AI ki memory badhti hai"],
                correctOptionIndex: 1
            }
        ]
    },
    {
        levelNumber: 3,
        title: "Few-Shot Prompting",
        description: "AI ko kuch examples dekar complex pattern samjhana.",
        content: [
            {
                topicTitle: "Learning from Examples",
                text: "Jab task complex ho, toh hum AI ko 2-3 examples dete hain taaki wo pattern samajh sake.",
                examplePrompt: "Input: Happy -> Output: Positive. Input: Sad -> Output: Negative. Input: Excited -> Output: ?",
                aiResponseExample: "Positive"
            }
        ],
        practiceTask: {
            instruction: "AI ko 2 examples dijiye 'Fruit -> Color' ke aur teesra puchiye.",
            hint: "Format: Apple: Red, Banana: Yellow, Grapes: ?",
            expectedKeywords: ["Green", "Purple"]
        },
        questions: [
            {
                questionText: "Few-shot prompting mein 'Few' ka kya matlab hai?",
                options: ["Koi bhi example nahi", "Kuch examples (usually 2 to 5)", "Poora dataset"],
                correctOptionIndex: 1
            }
        ]
    }
];

const seedDatabase = async () => {
    try {
        // Aapka existing connection function call ho raha hai
        await connectDB();

        // Pehle se agar data hai toh clear karein
        await Level.deleteMany();
        console.log("Old levels deleted.");

        // Naya data insert karein
        await Level.insertMany(levelsData);
        console.log("Success: 3 Demo Levels Seeded!");

        process.exit();
    } catch (error) {
        console.error("Seeding error:", error);
        process.exit(1);
    }
};

seedDatabase();