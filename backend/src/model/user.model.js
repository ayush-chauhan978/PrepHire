const mongoose = require('mongoose')

const userschema = mongoose.Schema({
    username:{
        type:String,
        unique:[true,"please provide the username"],
        required:true,
    },

    email:{
        type:String,
        unique:true,
        required:true,
    },
    password:{
        type:String,
        required:true,
    }
})

const usermodel = mongoose.model("user",userschema)

module.exports = usermodel