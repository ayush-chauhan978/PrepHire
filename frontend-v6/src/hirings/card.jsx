import React from "react";
import {BriefcaseBusiness} from 'lucide-react'
import "./hrg.scss"
const Card=(props)=>{
    
    return(
        <div className="card">
            <div className="top">
                <img src={props.image}/>
                <h2 id="job">JOB <BriefcaseBusiness size={20} /> </h2>
            </div>
            <div className="center">
                <h2 id="job">{props.company} <span>{props.posted}</span></h2>
                <br/>
                <h2>{props.role}</h2>
                <h3>{props.type}</h3>
                <h3>{props.level}</h3>
            </div>
            <div className='bottom'>
                <h2 id='paid'>{props.salary}</h2>
                <button onClick={()=>
                    window.open(props.apply,"_blank")
                }>APPLY</button>
            </div>
        </div>
    )
}

export default Card