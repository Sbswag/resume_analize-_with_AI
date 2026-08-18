const jwt = require("jsonwebtoken");
const userblacklistModel = require("../models/userblacklist.model");

async function authusers(req, res, next) {
    try {
        let token = req.cookies && req.cookies.token;

        if (!token && req.headers.authorization) {
            const parts = req.headers.authorization.split(" ");
            if (parts.length === 2 && parts[0] === "Bearer") {
                token = parts[1];
            } else {
                token = req.headers.authorization;
            }
        }

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized: No authentication token provided"
            });
        }

        const isblacklist = await userblacklistModel.findOne({ token });
        if (isblacklist) {
            return res.status(403).json({
                success: false,
                message: "Forbidden: Token has been invalidated (logged out)"
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized: Invalid or expired token"
        });
    }
}

module.exports = { authusers };