require("dotenv").config();
const app = require("../src/app.js");
const connectdb = require("../config/database.js");

module.exports = async (req, res) => {
    try {
        await connectdb();
    } catch (err) {
        console.error("DB connection error in serverless handler:", err);
    }
    return app(req, res);
};
