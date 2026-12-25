import React from "react";
import "./sel.scss"
import {ChevronRight} from "lucide-react"
import { useNavigate } from "react-router-dom";
const Selection=()=>{
    const navigate=useNavigate()
    return(
        <div className="entire">
            <div className="left">
                <h1>SELECT THE GIVEN OPTION</h1>
                <div className="col">
                    <button onClick={()=>navigate("/select/dsa")}>DSA<ChevronRight size={40} id="dsa"/></button>
                    <button onClick={()=>navigate("/select/cn")}>Computer Network<ChevronRight size={40} id="dsa" /></button>
                    <button onClick={()=>navigate("/select/oops")}>OOPS<ChevronRight size={40} id="dsa"/></button>
                    <button onClick={()=>navigate("/select/sql")}>SQL<ChevronRight size={40}  id="dsa"/></button>
                </div>
                
            </div>
            <div className="right">
                <h2>ABOUT INTERVIEW</h2>
                <h3 id="des">
                    Current Situation of Job Interviews in the Tech Industry
                    The job market has become more competitive than ever before. Thousands of candidates apply for a single job opening, making the interview process challenging and selective.
                    Companies are no longer focusing only on academic scores. They want candidates who possess practical skills, problem-solving abilities, and the confidence to work in real-world environments.<br/>
                    Most software companies now conduct multiple rounds of interviews. These rounds may include online assessments, coding tests, technical interviews, managerial discussions, and HR interviews.<br/>
                    Data Structures and Algorithms remain one of the most important topics for freshers applying to product-based companies. Candidates are expected to solve coding problems efficiently.
                </h3>
            </div>
        </div>
    )
}

export default Selection