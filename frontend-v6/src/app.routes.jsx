import {createBrowserRouter} from "react-router-dom"
import Login from './auth/pages/page'
import Regist from './auth/pages/page2'
import Newhiring from './hirings/jobs'
import Selection from './quiz/select'
import Quiz from "./quiz/final"
import ResumeAnalyzer from "./resume/analyze.resume"
import Home from "./home/start.home"
import ProtectedRoute from "./protect/protected.protect"

export const router = createBrowserRouter([
    {
        path:"/login",
        element:<Login/>,
    },
    {
        path:"/register",
        element:<Regist/>,
    },{
        path:"/",
        element:<Home/>,
    },
    {
        element:<ProtectedRoute/>,
        children:[
        {
            path:"/hiring",
            element:<Newhiring/>,
        },
        {
            path:"/select",
            element:<Selection/>
        },{
            path:"/select/:subject",
            element:<Quiz/>
        },{
            path:"/resume",
            element:<ResumeAnalyzer/>
        }]
    }
])