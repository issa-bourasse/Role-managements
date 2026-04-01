const jwt = require("jsonwebtoken")
require("dotenv").config()

exports.protect= (req,res,next) => {
    const authHeader = req.headers.authorization;
    if(!authHeader) return res.status(401).json({message:"No token provided"})
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : authHeader;

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded
        next()
    }catch(err){
        return res.status(401).json({message:"Forbidden"})
    }
}

exports.authorize = (...roles) => {
    return (req,res,next)=>{
        if(!roles.includes(req.user.role)){
            return res.status(403).json({message:"Forbidden"})
        }
        next()

    }
}