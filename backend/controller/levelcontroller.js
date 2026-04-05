const Level = require('../model/levelmodel');
const User = require('../model/usermodel');

// 1. Get All Levels (For Dashboard Roadmap)
exports.getAllLevels = async (req, res) => {
    try {
        const userId = req.user.id;
        const user = await User.findById(userId).select('currentLevel completedLevels');
        
        const levels = await Level.find({}, 'levelNumber title description').sort({ levelNumber: 1 });

        // Har level ke saath status bhejenge taaki frontend filter kar sake
        const levelsWithStatus = levels.map(lvl => ({
            ...lvl._doc,
            isUnlocked: lvl.levelNumber <= user.currentLevel,
            isCompleted: user.completedLevels.includes(lvl.levelNumber)
        }));

        res.status(200).json(levelsWithStatus);
    } catch (error) {
        res.status(500).json({ message: "Error fetching levels", error });
    }
};

// 2. Get Single Level Details
exports.getLevelByNumber = async (req, res) => {
    try {
        const { number } = req.params;
        const userId = req.user.id;

        const user = await User.findById(userId);
        
        // Logical Check: Kya user is level tak pahuncha hai?
        if (parseInt(number) > user.currentLevel) {
            return res.status(403).json({ 
                success: false, 
                message: "This level is locked. Complete previous levels first!" 
            });
        }

        const level = await Level.findOne({ levelNumber: number });
        if (!level) return res.status(404).json({ message: "Level not found" });

        res.status(200).json(level);
    } catch (error) {
        res.status(500).json({ message: "Error fetching level details", error });
    }
};

// 3. Complete Level (The Crucial Part)
exports.completeLevel = async (req, res) => {
    try {
        const { levelNumber, score } = req.body;
        const userId = req.user.id;
        const lvlNum = parseInt(levelNumber);

        const user = await User.findById(userId);

        if (score >= 80) {
            // 1. completedLevels array mein add karein agar pehle se nahi hai
            if (!user.completedLevels.includes(lvlNum)) {
                user.completedLevels.push(lvlNum);
            }

            // 2. Agar user ne apna 'current' level pass kiya hai, toh next unlock karo
            if (user.currentLevel === lvlNum) {
                user.currentLevel += 1;
            }

            await user.save();

            return res.status(200).json({ 
                success: true, 
                message: "Level Up! Progress synchronized.", 
                nextLevel: user.currentLevel,
                completedLevels: user.completedLevels
            });
        }

        res.status(400).json({ success: false, message: "Score too low. Try again!" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server error during sync", error });
    }
};