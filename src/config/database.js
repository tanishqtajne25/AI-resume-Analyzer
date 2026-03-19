const mongoose = require("mongoose")

async function connectToDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Successfully connected to mongoDB")
    } catch (err){
        console.log("Error connecting to mongoDB: ", err)
    }
}

module.exports = connectToDB;
