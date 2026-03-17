require("dotenv").config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const PORT = process.env.PORT || 7000;
app.use(express.json());
const DB_URL = process.env.URL;
const bcrypt = require("bcrypt")





async function dbconnction() {
    try{
        await mongoose.connect(DB_URL);
        console.log("worked")
    }catch(err){
        console.log("error details: ", err.message)
    }
    
}


dbconnction()

// Routers
const userRoutes = require("./routes/userRoutes");

app.use("/api", userRoutes)
// بدل ما هستخدم البوست والجيت هنستخدم الااب دوت يوز عشان تستدعي الدالة ككأنك بتستدعي فانكشن



app.listen(PORT, ()=>{
    console.log("worked on port: ", PORT)
})