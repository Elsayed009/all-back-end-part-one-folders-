const express = require("experss");
const router = express.Router(); // a clone of the app linking the app router

const {createUser, getUser} = require("../controllers/userController")
router.post("/users",createUser);
router.get("/users", getUser);


module.exports = router;

