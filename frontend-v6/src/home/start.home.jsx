import React from "react";
import {ArrowRight,BriefcaseBusiness,FileSearch,SquareText} from 'lucide-react'
import {Link} from "react-router-dom"
import './col.scss'
import Animation3D from "./cube";


const Home=()=>{
    return(
        <div className="main-container">
            <div className="top">
                    <div className="prep1"> 
                        <img src="https://images.pexels.com/photos/28844179/pexels-photo-28844179.jpeg?cs=srgb&dl=pexels-caleb-falkenhagen-216813613-28844179.jpg&fm=jpg"/>
                        <h1>PrepHire AI</h1>
                    </div>
                    <div className="prep2">
                        <Link to="/login" id="bt1" >LOGIN</Link>
                        <Link to="/register" id="bt2">SIGNUP</Link>
                    </div>
            </div>

            <div className="middle">
                <div className="left">
                     <h2 id="tag">Your All-in-One Interview Platform</h2>

                    <h1 id="tag2">Prepare. Practice. <span>Get Hired</span></h1>
                    <h2 id="tag3">Build a job-ready profile with AI-powered resume analysis.<br/>
                        subject quizzes,real job openings and curated interview resources.
                    </h2>
                    <div className="tag4">
                        <div className="first">
                            <h2><FileSearch className="resume-icon" size={44} /><br/>Resume Analyzer</h2>
                            <h3>Get AI feedback ,ATS Score and improvement tips for your resume<Link to="/resume" id="un1"><ArrowRight size={40} /></Link></h3>
                        </div>
                        <div className="second">
                            <h2><SquareText className="resume-icon" size={44} /><br/>Quiz Practice</h2>
                            <h3>Test your knowledge with subject-wise quizes and MCQs<Link to="/select" id="un2"><ArrowRight size={44} /></Link></h3>
                        </div>
                        <div className="third">
                            <h2><BriefcaseBusiness className="resume-icon" size={40} /><br/>Hiring & Job Openings </h2>
                            <h3>Explore the latest job opportunities from top companies<Link to="/hiring" id="un3"><ArrowRight size={40} /></Link></h3>
                        </div>
                    </div>
                </div>
                <div className="right">
                    <Animation3D/>
                    <img src="https://static.vecteezy.com/system/resources/previews/032/619/020/large_2x/laptop-computer-and-books-on-a-table-in-a-public-library-generative-ai-photo.jpeg"/>
                </div>

                
            </div>
        </div>
    )
}

export default Home