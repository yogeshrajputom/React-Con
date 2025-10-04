import { useState } from 'react'
import Navbar from './component/navbar'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './component/home'
import About from './component/about'
import Contact from './component/contact'
import User from './component/user'
import './App.css'

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <><Navbar /><Home /></>
    },
    {
      path: "/about",
      element: <><Navbar /><About /></>
    },
    {
      path: "/contact",
      element: <><Navbar /><Contact /></>
    },
    {
      path: "/user/:username",
      element: <><Navbar /><User /></>
    }
  ])
  return (
    <>

      <RouterProvider router={router} />
    </>
  )
}

export default App
