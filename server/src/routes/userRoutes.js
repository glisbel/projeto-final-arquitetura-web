const r=require("express").Router();
const c=require("../controllers/userController");
r.post("/register",c.register);
r.post("/login",c.login);
module.exports=r;
