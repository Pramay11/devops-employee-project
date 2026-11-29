
const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        const username = process.env.MONGO_USERNAME;
        const password = process.env.MONGO_PASSWORD;

        const mongoURI =
            `mongodb://${encodeURIComponent(username)}:${encodeURIComponent(password)}@mongodb:27017/employee_management?authSource=employee_management`;

        await mongoose.connect(mongoURI);

        console.log("MongoDB connected successfully with authentication");
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
