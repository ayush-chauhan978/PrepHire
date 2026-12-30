import axios from 'axios'

export const getquestions=async(subject)=>{
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/auth/${subject}`,
        {
            withCredentials:true
        }
    )
    return res.data
}

