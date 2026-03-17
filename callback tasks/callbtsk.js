

require("dotenv").config();
const express = require("express");
const mangoose = require("mongoose");
const app = express();

// database connection
async function connectDB() {
    try {
        // mongoose connection and dotenv file usage and linking the private info from .env file
        await mangoose.connect(process.env.db_host);
        console.log("database connected");
    } catch (error) { 
        console.log("database connection failed", error);
    }
}
connectDB(); //dont froget to call the function

// const port = 5000 || process.env.PORT; // if you want to use env file uncomment this line and comment the next line THE 
const port = 3000 || process.env.PORT;
app.get("/frist", (req, res)=> {
    res.send("say hi")
});

app.listen(port, ()=> {
    console.log("server is running");
});





















// entring the function
// async function run() {
// // running the code inside the function
// //this first line inside the function runs first
// console.log("1");
// // the compilor sees an await keyword and pauses the function execution here
// // it moves out of the function and runs the code after the function call
// // after that code is executed it comes back to this function and resumes execution from here   
// await new Promise((resolve) => {
//     setTimeout(() => {
//  console.log("2");
//  resolve();
//  }, 1000);
//  });
// console.log("3");
// }
// //code first seen starts executing from here
// run();

// console.log("4");