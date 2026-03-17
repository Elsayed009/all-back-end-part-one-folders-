// 1 - get security variables from env file 
// so we want to import .evn congfigrations with what??! 
// with the requier mehtod:
require("dotenv").config();

// prepare server with express
// 1- puting it in a variable to become easy to call (as an alias)
const express = require("express");
//اعطاء اسم للدالة حتى يتم النداء عليها باسمها بدل من النداء عليها كدالة
const app = express();
const PORT =process.env.PORT || 9000;
//end port express
const mongoose = require("mongoose");
// this a middleware which makes the server understant the josn data that being requested from the body
app.use(express.json()); 

// showing data in console logs to understand thd concept
// console.log(app);
// console.log(express.json());
// console.log(express);

// now its time to make a link or a connection with the DB
// so we will use a async func with try and await and catch
// and this func tring the connection seccuss or fail
async function dbconnection() {
    try{
        // here we are getting the server url from the mongoose connection
        // so thats why you are seeing us calling mongoose and calling the secret db_url from the .env file
        await mongoose.connect(process.env.DB_URL);
        console.log("database has connected seccussfully")
    }catch (err){
            console.log("connection failed, Error Details: ", err)
    }
    
}

// calling the database connection function to get the url by exuting it
dbconnection();

// requiring the models from the model folder which we created!!
const User = require ("./model/User");
// const Products = require ("./model/products");


//require models

// Middleware to parse JSON request bodies
app.post("/Users", async (req, res)=>{
    try {
        const user =await User.create(req.body)
        
        console.log(req.body)
        res.json({
            msg: "created done",
            data: user
        });
        res.send("hi user")
    }catch (error) {
        // res.status(500).json({message: "Server error"});
        console.log("error: ", error.message)
    }
});

app.post("/Products", async (req, res)=>{
    try {
       // get data from req.body
       const {title, content} = req.body;
    //    const title = req.body.title;
        // return console.log(req);
        // return console.log(req.body);
       // insert data to db
       const post = await Post.create({
        title,
        content,
        user: req.body.userId
       });
       res.json({
        msg: "post created",
        data: post
       });

    }catch (error) {
        // res.status(500).json({message: "Server error"});
        console.log("error: ", error.message)
    }
});


// app.get( "/posts", async (req, res)=>{
//     try{
//         const post = await Post.find().populate("user", "username");
//         res.json({
//             data: post,

//         });
//     }catch{
        

//     };
// })

app.listen (PORT, () => {
    console.log (`Second server is running on port ${PORT}`);
});  