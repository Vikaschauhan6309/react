import React, { useState } from 'react'

const ThemeChange = () => {

    const[isDark,setIsDark]=useState(false)
  return (
    <>
     <div style={{
        background: isDark? "green":"red",
        height:"100vh"
     }}>
        <button  onClick={()=>setIsDark(false)}>Dark</button>
        <button onClick={()=>setIsDark(true)} >Light</button>
     </div>
    </>
  )
}

export default ThemeChange
