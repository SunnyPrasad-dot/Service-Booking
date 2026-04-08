let mongoose = require("mongoose");

let connectDB = async ()=>{
    try {
        let connectMongoDB = await mongoose.connect(process.env.MONGO_URL);
        console.log(`MOngoDb connected: ${connectMongoDB.connection.host}`);
    } catch (error) {
        console.log("DB connection error:", error);
        process.exit(1);
    }
}

module.exports = connectDB;