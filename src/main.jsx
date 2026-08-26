import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import "bootstrap/dist/css/bootstrap.min.css"
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import LoginMain from './Login/LoginMain'
import ErrorPage from './ErrorPage'

const router = createBrowserRouter([
  {path:"/",
    element:<LoginMain/>,
    errorElement:<ErrorPage/>
  },
  {},
  {}])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
