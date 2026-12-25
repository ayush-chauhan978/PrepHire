import axios from "axios"

export const analyzeResumeAPI=async(file)=>{
    const formData = new FormData()

    formData.append("resume",file)

    const response = await axios.post(
        "http://localhost:3000/api/auth/analyze",
        formData
    )

    return response.data
}
 