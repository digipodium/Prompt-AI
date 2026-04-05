const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1]; // Split by space

    if (!token) {
        return res.status(401).json({ message: "Access failed: No token provided" });
    }

    try {
        const decoded = jwt.verify(token, process.env.MyScreetKey);
        req.user = decoded; 
        next(); 
    } catch (err) {
        res.status(403).json({ message: "Invalid token" });
    }
};

module.exports = verifyToken;