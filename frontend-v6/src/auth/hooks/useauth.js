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
        try{
            await logout()
            setUser(null);
        }
        catch(err){
            console.log(error.response?.data?.message || error.message)
            throw error;
        }
        finally{
            setLoading(false)
        }
    }

    return {user,loading,handlelogin,handlelogout,handleregister}
}