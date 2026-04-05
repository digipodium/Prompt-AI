const Level = require('../model/levelmodel');
const User = require('../model/usermodel');

// 1. Get All Levels (For Dashboard Roadmap)
exports.getAllLevels = async (req, res) => {
    try {
        // Sirf basic info fetch karenge (Number aur Title)
        const levels = await Level.find({}, 'levelNumber title description').sort({ levelNumber: 1 });
        res.status(200).json(levels);
    } catch (error) {
        res.status(500).json({ message: "Error fetching levels", error });
    }
};

// 2. Get Single Level Details (For LMS Page)
exports.getLevelByNumber = async (req, res) => {
    try {
        const { number } = req.params;
        const userId = req.user.id; // Auth middleware se milega

        // Check user progress: Kya user is level ke liye eligible hai?
        const user = await User.findById(userId);
        if (parseInt(number) > user.currentLevel) {
            return res.status(403).json({ message: "This level is locked. Complete previous levels first!" });
        }

        const level = await Level.findOne({ levelNumber: number });
        if (!level) {
            return res.status(404).json({ message: "Level not found" });
        }

        res.status(200).json(level);
    } catch (error) {
        res.status(500).json({ message: "Error fetching level details", error });
    }
};

exports.completeLevel = async (req, res) => {
    const { levelNumber, score } = req.body;
    const userId = req.user.id;

    if (score >= 80) {
        const user = await User.findById(userId);
        // Level increment sirf tabhi jab user current level pass kare
        if (user.currentLevel === parseInt(levelNumber)) {
            user.currentLevel += 1;
            await user.save();
            return res.json({ message: "Level Up! Next level unlocked.", nextLevel: user.currentLevel });
        }
        return res.json({ message: "Level already passed." });
    }
    res.status(400).json({ message: "Score too low. Keep practicing!" });
};