const mongoose = require("mongoose");
const addressSchema= new mongoose.Schema({
    country : String,
    address: {
        type: String,
        required: true
    }
});

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true, // Username is required and not null
        unique: true // Ensures username is unique
    },
    email: String,
    age: {
        type: Number,
        min: 18, // Age cannot be negative    
        max: 120 // Age cannot exceed 120
    },

        address: addressSchema // Embedding the address schema within the user schema
    }, { timestamps: true } // Automatically manage createdAt and updatedAt fields
// Collection name will be 'users' in the database
);
//    module.exports = mongoose.model("User", userSchema); // Compiling schema into a model named 'User'   mytable 
const User = mongoose.model("User", userSchema);
module.exports = User; // Exporting the User model for use in other parts of the application    