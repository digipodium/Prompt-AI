const mongoose = require('mongoose');

const levelSchema = new mongoose.Schema({
  levelNumber: { 
    type: Number, 
    required: true, 
    unique: true 
  },
  title: { 
    type: String, 
    required: true 
  },
  description: { 
    type: String 
  },
  
  // LMS Content: Isme multiple slides ya topics ho sakte hain
  content: [
    {
      topicTitle: String,
      text: String,
      examplePrompt: String,
      aiResponseExample: String
    }
  ],

  // AI Practice Task: Jo user playground mein karega
  practiceTask: {
    instruction: String,
    hint: String,
    expectedKeywords: [String] // Optional: Check karne ke liye ki user sahi direction mein hai
  },

  // Assessment: Level ke end ka quiz
  questions: [
    {
      questionText: String,
      options: [String],
      correctOptionIndex: Number
    }
  ],

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Level', levelSchema);