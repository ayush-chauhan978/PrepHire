import React , {useState} from "react"
import ResumeUpload from "./Resumeupload"
import ResumeResult from "./resumeresult"
import { analyzeResumeAPI } from "./api.resume"
import "./stlye.scss"

const ResumeAnalyzer =()=>{
    const[file,setFile] = useState(null)
    const[result,setResult] = useState("")
    const[loading,setLoading] = useState(false)

    const analyzeresume=async()=>{
        if(!file){
            alert("Please upload your resume")
            return
        }

        try{
            setLoading(true)
            setResult("")

            const data = await analyzeResumeAPI(file)

            setResult(data.analysis)
        } catch(err){
            console.error(err)
            alert("Unable to analyze resume")
        } finally{
            setLoading(false)
        }
    }
    return(
        <div className="resume-container">
            <h1>AI Resume Analyzer</h1>
            <div className="show">
                <ResumeUpload 
                    setFile={setFile}
                    analyzeresume={analyzeresume}
                    loading={loading}
                />

                {<ResumeResult result={result} />}
            </div>
        </div>
    )
}

export default ResumeAnalyzer