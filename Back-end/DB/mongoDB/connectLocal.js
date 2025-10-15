const mongoose = require("mongoose");

const MONGO_LOCAL_URI =  "mongodb://localhost:27017/projectServer";

const connectLocal = async () => {
    try {
        await mongoose.connect(MONGO_LOCAL_URI);
        console.log("Connected to MongoDB locally");
        
    } catch (error) {
        console.error("Could not connect toe MongoDB locally", error.message)
    }
}

module.exports = connectLocal;