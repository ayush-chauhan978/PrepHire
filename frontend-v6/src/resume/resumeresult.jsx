import React from "react";

const ResumeResult=({result})=>{
    return(
        <div className="resume-result">
            <h2>Resume Analysis</h2>

            <p style={{whiteSpace:"pre-wrap"}}>
                {result}
            </p>
        </div>
    )
}

export default ResumeResult;