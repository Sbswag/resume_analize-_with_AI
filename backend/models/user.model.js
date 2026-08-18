const mongoose = require("mongoose");

/*
========================================
USER SCHEMA
========================================
*/

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Username is required"],
        unique: true,
        trim: true,
    },

    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        trim: true,
        lowercase: true,
    },

    password: {
        type: String,
        required: [true, "Password is required"],
    },
});

/*
========================================
USER MODEL
========================================
*/

const userModel = mongoose.model(
    "User",
    userSchema
);

/*
========================================
EXPORT MODEL
========================================
*/

module.exports = userModel;