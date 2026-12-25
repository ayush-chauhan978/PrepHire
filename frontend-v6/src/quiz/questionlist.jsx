function QuestionList({questions}){
    return(
        <>
            {questions.map((q)=>(
                <div key={q._id}>
                    <h2>{q.question}</h2>
                </div>
            ))}
        </>
    )
}

export default QuestionList