import { useState } from 'react'
import './App.css' 
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Service from './components/Service'
import Pricing from './components/Pricing'
import Gallery from './components/Gallery'
import About from './components/About'
import Contact from './components/contact'
import Footer from './components/Footer'

function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element:
        <div>
          <Navbar/>
          <Home/>
          <Service/>
          <Pricing/>
          <Gallery/>
          <About/>
          <Contact/>
          <Footer/>
        </div>
    },
    {
      path: '/services',
      element:
        <div>
          <Navbar/>
          <Service/>
          <Footer/>
        </div>
    },
    {
      path: '/pricing',
      element:
        <div>
          <Navbar/>
          <Pricing/>
          <Footer/>
        </div>
    },
    {
      path: '/gallery',
      element:
        <div>
          <Navbar/>
          <Gallery/>
          <Footer/>
        </div>
    },
    {
      path: '/about',
      element:
        <div>
          <Navbar/>
          <About/>
          <Footer/>
        </div>
    },
    {
      path: '/contact',
      element:
        <div>
          <Navbar/>
          <Contact/>
          <Footer/>
        </div>
    }
  ])

  const [count, setCount] = useState(0)

  return (
    <div>
      <RouterProvider router={router}/>
    </div>   
  )
}

export default App
