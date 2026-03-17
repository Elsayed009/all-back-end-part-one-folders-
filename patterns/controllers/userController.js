const User = require("../models/User");

const createUser = async (req, res)=> {
    try{
        //geting data
        const {name, email} = req.body;
        if(!name || !email) return res.status(400).json({msg: "mising data"});
            const newUser = await User.create({
                name,
                email
            });
            res.status(201).json({
                msg: "done",
                data: newUser
            })


    }catch (err){
        res.status(500).json({
            msg: "server Error",
             error: err.message
            });
        console.log(err.message);
    }
}



const getUser = async (req, res)=> {
    try{
        const users = await User.find();
        res.status(200).json({
            data: users
        })

    }catch(err){
        res.status(500).json({
            msg: "server Error",
             error: err.message
            });
        console.log(err.message);
    }
}


module.exports = {
    createUser,
    getUser
}
