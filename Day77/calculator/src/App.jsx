import React, { useState } from 'react'
import Calculator from './components/Calculator'
import Demo from './components/Demo'
import Left from './components/Left'
import Right from './components/Right'

const App = () => {
   const[data,setData]=useState(false)
  return (
    <div   >
      {/* <Calculator/> */}
      {/* <Demo/> */}

      <Left theme={data} set={setData}/>
      <Right theme={data} sets={setData} />
    </div>
  )
}

export default App
