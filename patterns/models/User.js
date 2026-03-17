const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: String

}, {timestamps: true})

const User = mongoose.model("User", userSchema);
module.exports = User;

// afeter that we need to make the method post or get func

