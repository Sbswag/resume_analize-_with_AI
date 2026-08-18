const mongoose = require("mongoose");

const connectdb = async () => {
    if (mongoose.connection.readyState === 1) {
        return;
    }
    const primaryUri = (process.env.MONGO_URI || "").trim();
    const localUri = "mongodb://127.0.0.1:27017/logindata";

    if (primaryUri) {
        try {
            console.log("Attempting to connect to primary MongoDB...");
            await mongoose.connect(primaryUri, { serverSelectionTimeoutMS: 4000 });
            console.log("Database connected successfully (Primary)");
            return;
        } catch (error) {
            console.warn("Primary MongoDB connection failed (" + error.message + "). Falling back to local MongoDB...");
        }
    }

    try {
        console.log("Connecting to local MongoDB (mongodb://127.0.0.1:27017/logindata)...");
        await mongoose.connect(localUri, { serverSelectionTimeoutMS: 4000 });
        console.log("Database connected successfully (Local MongoDB)");
    } catch (localError) {
        console.error("All MongoDB connections failed:", localError.message);
        process.exit(1);
    }
};

module.exports = connectdb;