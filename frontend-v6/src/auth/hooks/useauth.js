import { Authcontext } from "../auth.context";
import { useContext } from "react";
import {login,register,logout,getme} from '../service/auth.api'

export const useAuth=()=>{
    const context = useContext(Authcontext)

    const{user,setUser,loading,setLoading}=context

    const handlelogin = async({email,password})=>{
        setLoading(true)
        try{

            const data = await login({email,password})
            setUser(data.user)

            return true
        }
        catch(err){
                console.log(err.response?.data?.message || err.message)
                return false
        }finally{
            setLoading(false)
        }
    }

    const handleregister = async({username,email,password})=>{
        setLoading(true)
        try{
            const data = await register({username,email,password})
            setUser(data.user)
            return true
        }
        catch(err){
            console.log(err.response?.data?.message || err.message)
            return false
        }
        finally{

            setLoading(false)
        }
    }

    const handlelogout = async() => {
        setLoading(true)
        await logout()
        setUser(null);
        setLoading(false)
    }

    return {user,loading,handlelogin,handlelogout,handleregister}
}