const mongoose = require("mongoose");
module.exports = mongoose.model("User", new mongoose.Schema({
 nome:String,
 email:{type:String,unique:true},
 senha:String,
 role:{type:String,enum:["admin","user"],default:"user"}
}));
