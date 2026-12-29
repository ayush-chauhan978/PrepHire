import axios from "axios"

export const analyzeResumeAPI=async(file)=>{
    const formData = new FormData()

    formData.append("resume",file)

    const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/analyze`,
        formData,
        {
            withCredentials:true
        }
    )

    return response.data
}
 