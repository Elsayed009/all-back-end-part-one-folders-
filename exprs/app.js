
require("dotenv").config();
const express = require("express");
const mangoose = require("mongoose");
const app = express();

// database connection
async function connectDB() {
    try {
        await mangoose.connect("mongodb://localhost:27017/your_database_name");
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


// console.log("start")
// for(let i =0; i<=100; i++){
    
// }

// setTimeout(() => {
//     console.log("logging")
// }, 2000);
// console.log("end")


// callback concept example

// function getData(callback){
//     setTimeout(() => {
//         console.log("load data")
//         callback();
//     }, 3000);
// };
//     console.log("start");
//     getData(()=>{
//         console.log("use data")
//     });


// console.log("end")



// // promiess concept example
// console.log("data start")

// function getData(){
//     return new Promise((resolve, reject)=> {
//         setTimeout(() => {
//             resolve(console.log("data arrived"));
            
//         }, 3000);
//     })
// };
// console.log("waiting data transmitting")

// getData().then().catch()


// function pros(tasks) {
//     return new Promise ((res, rej) => {
//         let compelet = [];
//             for( let i = 0; )
//         return rej(console.log("task filed"))
//     })
   
// }


// let x = 'a';
// console.log(Number(x))

// function test() {
//     function inner() {
//        return 3;
//     }
//     return inner();

// }



// let a= 11;
// let b = 22;
// let c = 19;
// let x = 10;
// if(a>x && b>x && c>x){

//     let d = (a>b? (a>c? a:c): (b>c? b:c));
//     // let d = (a>b)? (a>c)? a:c : (b>c)? b:c;
//     console.log(d);
// }else{
//     console.log("x is greater than one of a,b,c ");
     
// };

// function getUserFromDatabase(id) {
//     return new Promise((resolve, reject) => {
//         resolve({ id, username: "mohmed" }); // if key is the same name as value you can write only once
// })
// }


// async function startApp() {
//     console.log("Starting app...");
//     for (let i = 1; i <= 100; i++) {
//         console.log(`Fetching user with id: ${i}`);
// }
// console.log("App started.");
// }
// startApp();


// const epxpress =require("express");














