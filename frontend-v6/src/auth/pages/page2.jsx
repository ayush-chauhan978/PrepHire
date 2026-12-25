import React, { useState } from 'react'
import './auth.form.scss'
import { useAuth } from '../hooks/useauth'
import { useNavigate,Link } from 'react-router-dom'

function Regist(){
    const{loading,handleregister} = useAuth()

    const[username,setUsername]=useState("")
    const[email,setEmail] = useState("")
    const[password,setPassword] = useState("")

    const navigate = useNavigate()
    const handleSubmit=async(e)=>{
        e.preventDefault()
        const success = await handleregister({username,email,password})
        if(success){
            navigate("/")
        }
        if(loading){
            return (
                <h1>Loading...</h1>
            )
        }
    }
    return(
        <main className="auth-page">
            <div className='form-container'>
                <h1>REGISTER</h1>
                <form onSubmit={handleSubmit}>

                    <div className='input-grade'>
                        <label htmlFor='username'>Username</label>
                        <input onChange={(e)=>{setUsername(e.target.value)}} type='username' name='username' placeholder='Enter your username' />
                    </div>
                    <div className='input-grade'>
                        <label htmlFor='email'>Email</label>
                        <input onChange={(e)=>{setEmail(e.target.value)}}type='email' name='email' placeholder='enter your email'/>
                    </div>
                    <div className='input-grade'>
                        <label htmlFor='password'>Password</label>
                        <input onChange={(e)=>{setPassword(e.target.value)}}type='password' name='password' placeholder='Enter your password'></input>
                    </div>
                    <button className='button primary-button'>REGISTER</button>
                </form>
                <p>Already have an Account?<Link to='/login'>Login</Link></p>
            </div>
        </main>
    )
}

export default Regist