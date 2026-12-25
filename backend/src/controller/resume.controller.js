const {PDFParse} = require("pdf-parse")
const analyzeresume = require("../gemini")

const analyzeResume = async(req,res)=>{
    let parser

    try{
        if(!req.file){
            return res.status(400).json({
                message:"No resume uploaded"
            })
        }
        parser = new PDFParse({
            data:req.file.buffer
        })
        const pdfdata =await parser.getText()

        const resumeText = pdfdata.text

        if(!resumeText.trim()){
            return res.status(400).json({
                message:"No readable text found in PDF"
            })
        }
        const feedback = await analyzeresume(resumeText)


        res.status(200).json({
            analysis:feedback
        })
    }
    catch(error){
        console.log(error)

        res.status(500).json({
            message:"Error analyzing resume"
        })
    }
    finally{
        if(parser){
            await parser.destroy().catch(console.error)
        }
    }
}

module.exports=analyzeResume
