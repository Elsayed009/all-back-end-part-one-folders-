const mongoose = require("mongoose");
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price:{
        type: Number,
        required: true
    },
    stock: {
        type: Number,
        required: true
    }
},{timestamps: true})

const Product = mongoose.model("Porduct", productSchema);
module.exports= Product;


