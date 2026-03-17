// require express
const experss = require("express");
// لاستدعاء اي حاجة من النود ميديولز

//use express
// call express 
const app = experss();

//create port
const port = 3000;

// create route 
app.get("/home", (req,res)=> {
    res.send("welcome to home");
})
app.get("/about", (req,res)=> {
    res.send("welcome to about");
})

//listen on server
app.listen(port, ()=>{
    console.log("server is running");

});




