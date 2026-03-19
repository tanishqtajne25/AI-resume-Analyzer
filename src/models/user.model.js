const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: [true, "Username already taken"],
    },

    email: {
        type: String,
        unique: [true, "Account already exists with same email ID"],
        required: true,
    },

    password: {
        type: String,
        required: true,
    }
})

const userModel = mongoose.model("User", userSchema);

module.exports = userModel;