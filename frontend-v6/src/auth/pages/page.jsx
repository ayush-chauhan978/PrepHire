import React,{useState} from 'react'
import "./auth.form.scss"
import { useNavigate , Link } from 'react-router-dom'
import { useAuth } from '../hooks/useauth'

function Login(){
    const{loading,handlelogin} = useAuth()
    const[email,setEmail] = useState("")
    const[password,setPassword] = useState("")
    const navigate=useNavigate()

    const handleSubmit=async(e)=>{
        e.preventDefault()
        const success = await handlelogin({email,password})
        if(success){
            navigate("/")
        }
        if(loading){
            return (<h1>Loading...</h1>)
        }

    }
    return (
        <main className="auth-page">

            <div className='form-container'>
                <h1>LOGIN</h1>

                <form onSubmit={handleSubmit}>
                    <div className='input-grade'>
                        <label htmlFor='email'>EMAIL</label>
                        <input onChange={(e)=>{setEmail(e.target.value)}} type='email' name='email' placeholder='Enter your email address'/>
                    </div>
                    <div className='input-grade'>
                        <label htmlFor='password'>password</label>
                        <input onChange={(e)=>{setPassword(e.target.value)}} type='password' name='password' placeholder='Enter your password'/>
                    </div>

                    <button className='button primary-button'> Submit </button>
                </form>
                <p>Don't have an Account?<Link to='/register'>Register</Link></p>

            </div>
        </main>
    )
}


export default Login