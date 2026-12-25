const {GoogleGenAI} = require("@google/genai")

const ai = new GoogleGenAI({
    apiKey:process.env.GEMINI_API_KEY
})

async function analyzeresume(resumeText){
    const result = await ai.interactions.create({
        model:"gemini-3.8-flash",
        input:`
            Analyze this resume for a software developer role
            
            Resume:${resumeText}
            
            Provide:
            1.Strengths
            2.Weakness
            3.Missing technical skills
            4.Suggestions for improvement
            
            Base your feedback only on the resume`
    })
    return result.output_text
}

module.exports=analyzeresume