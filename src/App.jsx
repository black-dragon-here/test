import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Navbar from './components/Navbar'
import { createBrowserRouter,RouterProvider } from 'react-router'
import Home from './components/Home'
import Login from './components/Login'
import About from './components/About'
import User from './components/User'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const router = createBrowserRouter([
    {
      path:"/",
      element:<><Navbar/><Home/></>
    },
    
    {
      path:"/About",
      element:<><Navbar/><About/></>
    },
    
    {
      path:"/Login",
      element:<><Navbar/><Login/></>
    },
    {
      path:"/user/:userName",
      element:<><Navbar/><User/></>
    }
    
  ])

  return (
    <>
       
        <RouterProvider router={router}/>
      <section id="spacer"></section>
    </>
  )
}

export default App
