const mongoose = require("mongoose");
module.exports = mongoose.model("Product", new mongoose.Schema({
 nome:String,
 preco:Number,
 categoria:String,
 criadoPor:{type:mongoose.Schema.Types.ObjectId,ref:"User"}
}));
