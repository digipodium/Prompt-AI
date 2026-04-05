const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./connection'); // Aapki file ka sahi path
const Level = require('./model/levelmodel'); // Model ka sahi path

dotenv.config();

const levelsData = [
  // LEVEL 1: Foundations (Jo aapke paas pehle se hai, uska professional version)
  {
    "levelNumber": 1,
    "title": "Foundations of Prompt Engineering",
    "description": "Master the core structure of effective communication with Large Language Models (LLMs).",
    "content": [
      {
        "topicTitle": "1. The 4-Pillar Framework",
        "text": "Professional prompting relies on four pillars: Instruction (Task), Context (Background), Input Data (Information), and Output Indicators (Format). Specificity reduces AI hallucinations and ensures higher accuracy.",
        "examplePrompt": "Explain Python.",
        "aiResponseExample": "Act as a Senior Python Developer. Explain the concept of 'Decorators' using a real-world analogy of a gift wrapper. Output: 3 bullet points."
      }
    ],
    "practiceTask": {
      "instruction": "Design a persona-based prompt for a Project Manager discussing 'API Latency' risks.",
      "hint": "Start with 'Act as a...' and define your output format.",
      "expectedKeywords": ["Persona", "Manager", "Risk"]
    },
    "questions": [
      {
        "questionText": "Which pillar is responsible for defining the 'Persona' or 'Background Information'?",
        "options": ["Instruction", "Context", "Input Data", "Output Indicator"],
        "correctOptionIndex": 1
      }
    ]
  },

  // LEVEL 2: Persona & Role-Play (Professional Version)
  {
    "levelNumber": 2,
    "title": "Persona & Behavioral Engineering",
    "description": "Learn to manipulate AI behavior and tone by assigning specific professional roles.",
    "content": [
      {
        "topicTitle": "1. Strategic Role Assignment",
        "text": "By assigning a 'Persona', you force the AI to use specific domain knowledge and vocabulary. A 'Full Stack Developer' persona will provide more technical code than a general 'Assistant'.",
        "examplePrompt": "Give me career advice.",
        "aiResponseExample": "Act as a Tech Career Coach with 20 years of experience in Silicon Valley. Analyze the current demand for MERN stack and provide a 3-step roadmap for a junior dev."
      },
      {
        "topicTitle": "2. Tone and Audience Calibration",
        "text": "Persona prompting isn't just about 'who' the AI is, but 'who' it is talking to. You must specify the target audience (e.g., stakeholders, kids, or technical peers).",
        "examplePrompt": "Explain React.",
        "aiResponseExample": "Act as a Senior Lead. Explain React's Virtual DOM to a Non-Technical CEO using a 'Bank Ledger' analogy. Keep it professional and concise."
      }
    ],
    "practiceTask": {
      "instruction": "Act as a Senior Security Researcher. Explain 'SQL Injection' to a 10-year-old using a 'Library' analogy.",
      "hint": "Define both the Persona (Researcher) and the Audience (10-year-old).",
      "expectedKeywords": ["Security", "Injection", "Library", "Analogy"]
    },
    "questions": [
      {
        "questionText": "What is the primary benefit of Persona Prompting?",
        "options": ["Faster AI response", "Changes the tone, expertise level, and perspective of the output", "Increases AI's internal memory", "Automatically fixes code bugs"],
        "correctOptionIndex": 1
      }
    ]
  },

  // LEVEL 3: Few-Shot Prompting (Professional Version)
  {
    "levelNumber": 3,
    "title": "Few-Shot & Pattern Recognition",
    "description": "Guide AI through complex logic by providing examples and structural patterns.",
    "content": [
      {
        "topicTitle": "1. Understanding In-Context Learning",
        "text": "Few-shot prompting involves providing 2-5 examples of 'Input -> Output' pairs. This is crucial for tasks where the AI needs to follow a specific formatting style or custom logic that isn't standard.",
        "examplePrompt": "Classify these reviews.",
        "aiResponseExample": "Example 1: 'Great food' -> Positive. Example 2: 'Slow service' -> Negative. Example 3: 'Average taste' -> Neutral. Input: 'Ambience was good but pricey' -> Output:"
      },
      {
        "topicTitle": "2. Structure and Consistency",
        "text": "Consistency in example formatting is key. If your examples use 'Input: / Output:', the AI will replicate that exact structure. This reduces the need for long explanations.",
        "examplePrompt": "Convert dates.",
        "aiResponseExample": "2024/01/01 -> Jan 1st, 24. 2024/12/25 -> Dec 25th, 24. 2026/04/05 ->"
      }
    ],
    "practiceTask": {
      "instruction": "Provide 3 examples of 'Movie -> Genre' and ask the AI to classify 'Inception'.",
      "hint": "Format: [Movie Name]: [Genre]. Give 3 clear examples before the question.",
      "expectedKeywords": ["Sci-Fi", "Pattern", "Example"]
    },
    "questions": [
      {
        "questionText": "What does 'Few' represent in Few-Shot Prompting?",
        "options": ["Zero examples", "A small number of examples (usually 2-5) to show a pattern", "A complete dataset of 1000+ entries", "The speed of the AI model"],
        "correctOptionIndex": 1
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