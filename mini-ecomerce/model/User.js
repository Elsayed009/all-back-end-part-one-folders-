// first we need to require mongoose in an so_like variable so:
const mongoose = require("mongoose");
// const schema  = require("../../second_server/model/user");
// thats all what we need to link the model 
// after that we write the schema code, so:
 

// an in folder schema
const phoneSchema = new mongoose.Schema({
    phone: Number,
    country: {
        type: String,
        required: true
    }
});


// the true schema

// calling mongoose constractor by the " new",
// and calling the class name mongoose
// and getting the .schema method from it to initiating the schema
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,  // Username is required and not null
        unique: true
    },
    email: {
        type: String,
        required: true
    },
    age: Number,
    phone: phoneSchema
}, {timestamps: true});

// now we need to exports this model 
// so first we store it in a variable with the same name of the schema file
const User = mongoose.model("User", userSchema);
// finsh storing 
// time to exports it by using the module folders
module.exports = User;
// its just calling the variable