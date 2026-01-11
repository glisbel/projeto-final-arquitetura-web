const r=require("express").Router();
const c=require("../controllers/productController");
const auth=require("../middlewares/auth");
const admin=require("../middlewares/isAdmin");
r.get("/",c.list);
r.post("/",auth,admin,c.create);
module.exports=r;
