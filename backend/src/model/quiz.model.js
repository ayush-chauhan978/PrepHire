const mongoose = require('mongoose')

const Theoryques = new mongoose.Schema({
    category:{
        type:String,
        required:true,
        enum:['DSA','CN','OOPS','SQL']
    },
    question:String,
});

const sqlschema = new mongoose.Schema({
    question:String,
    options:[String],
    correctanswer:String
})

const Theorymodel = mongoose.model("theory-ques",Theoryques,"theory-ques")
const Sqlmodel = mongoose.model("sqlschema",sqlschema)

module.exports={
    Theorymodel,Sqlmodel
}
