import React from "react";

const ResumeUpload=({setFile,analyzeresume,loading})=>{
    return(
        <div className="resume-upload">
            <h2>Upload Your Resume</h2>

            <input
                type="file"
                accept=".pdf"
                onChange={(e)=>setFile(e.target.files[0] || null)}
            />

            <button
            onClick={analyzeresume}
            disabled={loading}>
                {loading?"Analyzing...":"Analyze Resume"}
            </button>
        </div>
    )
}

export default ResumeUpload