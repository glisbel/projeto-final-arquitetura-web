const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
exports.register = async (req,res)=>{
 const senhaHash = await bcrypt.hash(req.body.senha,10);
 const user = await User.create({...req.body, senha:senhaHash});
 res.json(user);
};
exports.login = async (req,res)=>{
 const user = await User.findOne({email:req.body.email});
 if(!user) return res.status(400).json({erro:"Usuário inválido"});
 const ok = await bcrypt.compare(req.body.senha,user.senha);
 if(!ok) return res.status(400).json({erro:"Senha inválida"});
 const token = jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET,{expiresIn:"1d"});
 res.json({token});
};
