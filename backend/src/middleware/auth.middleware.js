const jwt = require("jsonwebtoken")
const blacklistmodel = require('../model/blacklist.model.js')

async function authuser(req,res,next){
    const token = req.cookies.token

    if(!token){
        return res.status(401).json({
            message:"Token not provided"
        })
    }
    const istoken = await blacklistmodel.findOne({ token})

    if(istoken){
        return res.status(401).json({
            message:"token is invalid"
        })
    }

    try{
        const decode = jwt.verify(token,process.env.JWT_KEY)
        req.user = decode
        next()
    }
    catch(err){
        return res.status(401).json({
            message:"Invalid token"
        })
    }
}

module.exports = {authuser}