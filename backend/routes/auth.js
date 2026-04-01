const router = require("express").Router()
const User = require("../models/User")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")



// Register
router.post("/register" , async (req,res) => {
    console.log("Content-Type:", req.headers['content-type'])
    console.log("Body:", req.body)
    const {name,email,password} = req.body || {}
    if(!name || !email || !password) return res.status(400).json({message:"All fields are required"})
    const hashed = await bcrypt.hash(password,10)
    const user =  await User.create({name,email,password:hashed})
    res.json({message:"User created",user})
})

// Login
router.post("/login", async (req,res) => {
    const {email,password} = req.body
    const user = await User.findOne({email})
    if(!user) return res.status(400).json({message:"email not found"})
    const isMatch = await bcrypt.compare(password,user.password)
    if(!isMatch) return res.status(400).json({message:"Invalid password"})
    const token = jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET,{expiresIn:"7h"})
    res.json({message:"Login successful",token , user})
})


module.exports = router