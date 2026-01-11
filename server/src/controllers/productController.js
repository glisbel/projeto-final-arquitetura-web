const Product = require("../models/Product");
exports.create = async (req,res)=>res.json(await Product.create({...req.body,criadoPor:req.user.id}));
exports.list = async (req,res)=>res.json(await Product.find());
