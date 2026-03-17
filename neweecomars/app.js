
require("dotenv").config()

const express = require("express");
const app = express;
const mongoose = require("mongoose");
const PORT = process.env.PORT || 7000;
app.use(express.json());

async function dbconnect() {
    try{
        await mongoose.connect(process.env.DB_URL);
        console.log("connected successful")
    }catch (err){
        console.log("server failed", err.message);
    }
}

dbconnect();

app.listen(PORT, ()=> {
    console.log(`newEco server is running on portal: ${PORT}`)
})


