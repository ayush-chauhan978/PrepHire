import axios from 'axios'

export const getquestions=async(subject)=>{
    const res = await axios.get(`http://localhost:3000/api/auth/${subject}`)
    return res.data
}

