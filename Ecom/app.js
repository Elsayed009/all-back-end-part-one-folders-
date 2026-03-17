require("dotenv").config();
const express = require("express");
const app = express();
app.use(express.json());
const mongoose = require("mongoose");
const PORT= process.env.PORT || 6000;


async function dbconnection() {
    try{
        await mongoose.connect(process.env.DBURL)
        console.log("connected")
    }catch (err){
        console.log("error: ", err.message)
    }
}
dbconnection();

// models
const Product = require("./models/Product");




// Routes
app.post("/Product", async (req, res)=>{
try {
    // get data
    const {name, price, stock} = req.body
    // هنا في فكرة ان بيحصل فاليديت ان لازم اليوزر يكون باعت الكلام ده
    if (!name || !price || !stock) 
        return res.status(400).json({msg: "missed data"});
    console.log('done')
    const product = await Product.create({
        name:name,
        price: price,
        stock:stock
    })
    res.status(201).json({
        msg: "done create new product",
        data: product
    })
}catch (err){
    console.log("500 server failed",err.message)
}
})


// run the server
app.listen(PORT, ()=>{

    console.log(`serever ECO work on: ${PORT}`)})

    
