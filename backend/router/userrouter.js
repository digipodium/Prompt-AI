const express = require('express');
const router = express.Router();
const User = require("../model/usermodel");
const verifyToken= require('../middleware/verifyToken');
const jwt=require('jsonwebtoken');

//register route

router.post("/register", async(req,res)=>{
  try{
    const {Firstname, Lastname, email, password} = req.body;
    const user = await User.create({Firstname, Lastname, email, password});
    
    // Display all users as array in terminal
    const allUsers = await User.find();
    console.log("All Users (Array):", allUsers);
    
    res.status(201).json({message:"user registered Successfully", user});
  }
  catch(err){
    res.status(500).json({message:"error registering user", error:err.message})
  }
});

//login route
 
router.post("/login", async(req,res)=>{
  try{
    const {email, password} = req.body;
    const user = await User.findOne({email, password});
    
    if(!user){
      return res.status(401).json({message:"invalid credentials"})
    }
    
    // Display user data in terminal
    console.log("Logged in User:", [user]); // As array
    
    const token = jwt.sign({id:user._id}, process.env.MyScreetKey, {expiresIn:"1h"});
    res.json({token, user});
  }
  catch(err){
    res.status(500).json({message:"error logging in", error:err.message})
  }
});

//profile route
 
router.get("/profile", verifyToken, async(req,res)=>{
  const user = await User.findById(req.user.id).select("-password");
  console.log("User Profile:", [user]); // As array
  res.json({user});
});

module.exports=router;