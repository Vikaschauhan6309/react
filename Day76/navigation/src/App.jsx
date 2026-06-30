import React from 'react'
import Navbar from './components/Navbar'
// import './App.css'
import Sidebar from './components/Sidebar'
import Main from './components/Main'
import ThemeChange from './components/ThemeChange'

const App = () => {
  return (
    <div>
      {/* <Navbar/>
      <div style={{display:"flex"}}>
         <Sidebar/>
        <Main/>
      </div> */}

      <ThemeChange/>
      
    </div>
  )
}

export default App
