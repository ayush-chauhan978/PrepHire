import { useEffect,useState } from "react";
import axios from "axios";
import { Navigate,Outlet } from "react-router-dom";

function ProtectedRoute(){
    const[isuser,setIsuser]=useState(null)

    useEffect(()=>{
        const checkAuth=async()=>{
            try{
                await axios.get(
                    "http://localhost:3000/api/auth/get-me",
                    {withCredentials:true}
                )
                setIsuser(true)
            }
            catch(error){
                setIsuser(false)
            }
        }
        checkAuth()
    },[])
    if(isuser===null){
        return <h2>Checking authentication</h2>
    }

    return isuser?<Outlet/>:<Navigate to="/login" replace/>
}
export default ProtectedRoute