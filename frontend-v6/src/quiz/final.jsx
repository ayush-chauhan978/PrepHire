import { useParams } from "react-router-dom";
import { useState,useEffect } from "react";
import { getquestions } from "./quiz.api";
import QuestionList from "./questionlist";

function Quiz(){
    const {subject} = useParams();
    const[ques,setques]=useState([])
    useEffect(()=>{
        const loadquestion=async()=>{
            const data = await getquestions(subject)
            setques(data)
        }
        loadquestion()
    },[subject])
    return(
        <QuestionList questions={ques}/>
    )
}
export default Quiz