const  mongoose = require("mongoose");
// const User = require("./user");
const postSchema = new mongoose.Schema({
    title: {
        type: String,
        require: true, 
        // unique: true
    },
    content: {
        type: String,
        max: 255
    },
    user: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: "User",
        required: true
    }


}, {timestamps: true});
const Post = mongoose.model("Post", postSchema);
module.exports= Post;