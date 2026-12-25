const mongoose = require('mongoose')

const blacklistschema =new mongoose.Schema({
    token:{
        type:String,
        required:[true,"token is required to be added in blacklist"],
        unique:true
    }
},
    {
        timestamps:true
    }
)

const blacklistmodel = mongoose.model("blacklisted",blacklistschema)
module.exports = blacklistmodel