const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const userblacklistModel = require("../models/userblacklist.model");

function getStringField(value) {
    return typeof value === "string" ? value.trim() : "";
}

function getCookieOptions() {
    const isProd = process.env.NODE_ENV === "production";
    return {
        httpOnly: true,
        secure: isProd,
        sameSite: isProd ? "none" : "lax",
        maxAge: 24 * 60 * 60 * 1000
    };
}

/*
========================================
REGISTER CONTROLLER
========================================
*/
async function registerController(req, res) {
    try {
        const username = getStringField(req.body?.username);
        const email = getStringField(req.body?.email).toLowerCase();
        const password = getStringField(req.body?.password);

        // Validation
        if (!username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide username, email and password"
            });
        }

        // Check existing user
        const existingUser = await userModel.findOne({
            $or: [
                { email: email },
                { username: username }
            ]
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User already exists"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = await userModel.create({
            username,
            email,
            password: hashedPassword
        });

        // Generate JWT
        const token = jwt.sign(
            {
                id: user._id,
                email: user.email,
                username: user.username
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        // Store token in cookie
        res.cookie("token", token, getCookieOptions());

        // Success response
        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Register Error:", error);
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

/*
========================================
LOGIN CONTROLLER
========================================
*/
async function loginUserController(req, res) {
    try {
        const email = getStringField(req.query?.email || req.body?.email).toLowerCase();
        const password = getStringField(req.query?.password || req.body?.password);

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide email and password"
            });
        }

        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                email: user.email,
                username: user.username
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.cookie("token", token, getCookieOptions());

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Login Error:", error);
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

/*
========================================
LOGOUT CONTROLLER
========================================
*/
async function logoutcontroller(req, res) {
    try {
        let token = req.cookies?.token;
        if (!token && req.headers.authorization) {
            const parts = req.headers.authorization.split(" ");
            token = parts.length === 2 && parts[0] === "Bearer" ? parts[1] : req.headers.authorization;
        }
        if (token) {
            await userblacklistModel.create({ token });
        }
        const { maxAge: _maxAge, ...clearOptions } = getCookieOptions();
        res.clearCookie("token", clearOptions);

        return res.status(200).json({
            success: true,
            message: "Logout successful"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

/*
========================================
AUTH ME CONTROLLER
========================================
*/
async function authuserscontroller(req, res) {
    try {
        const user = await userModel.findById(req.user.id).select("-password");
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        res.status(200).json({
            success: true,
            message: "User profile found successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Internal server error"
        });
    }
}

/*
========================================
FIND ALL USERS CONTROLLER
========================================
*/
async function findalluserscontroller(req, res) {
    try {
        const users = await userModel.find().select("-password").sort({ createdAt: -1 });
        return res.status(200).json({
            success: true,
            message: "Registered users retrieved successfully",
            totalUsers: users.length,
            users: users
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message || "Internal server error"
        });
    }
}

module.exports = {
    registerController,
    loginUserController,
    logoutcontroller,
    authuserscontroller,
    findalluserscontroller
};
