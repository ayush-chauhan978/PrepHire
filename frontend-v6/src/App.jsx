import { RouterProvider } from "react-router-dom"
import  {router}  from "./app.routes.jsx"
import { Authprovider } from "./auth/auth.context.jsx"

function App() {

  return (
    <>
    <Authprovider>
      <RouterProvider router={router}/>
    </Authprovider>
    </>
  )
}

export default App

