import React, { useState } from 'react'
import Harry from './components/Harry'
import Dummy from './components/Dummy'
import Users from './components/Users'
import Characters from './components/Characters'
import Todo from './components/Todo'
 

const App = () => {

  const[count,setCount]=useState(0)
  return (
    <div  >
      {/* <h1>{count}</h1>


      <button onClick={()=>{
        setCount((prev)=>prev+1)
        setCount((prev)=>prev+1)
      }}>plus</button> */}

      {/* <Harry/> */}

      {/* <Dummy/> */}
      {/* <Users/> */}

      {/* <Characters/> */}

      <Todo/>
    </div>
  )
}

export default App
