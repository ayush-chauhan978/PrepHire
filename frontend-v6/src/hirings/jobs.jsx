import React from "react";
import Card from "./card";
import jobs from "./posting"

const Newhiring=()=>{
    return(
        <div className="opening">
            {jobs.map(function(elem){
                return <Card key={elem.id} company={elem.company} image={elem.image} role={elem.role} salary={elem.salary} type={elem.type} posted={elem.posted} apply={elem.applyLink} level={elem.level}/>
            })}
        </div>
    )
}

export default Newhiring