// import React, { useState } from 'react'

// const Left = ({set}) => {
//     // const[data,setData]=useState("")

//     const handleInput=(e)=>{
//       console.log(e.target.value)
//      return set(e.target.value)

//     }
//   return (
//     <div style={{border:"2px solid red",height:"30vh",width:"30vw"}}>

//         {/* <h1>{da}</h1> */}
//       <input 
//       type="text"
//     //   value={data}
//       onChange={handleInput} />
//     </div>
//   )
// }

// export default Left


import React from 'react'

const Left = ({set}) => {
  return (
    <div style={{border:"2px solid red",height:"20vh"}}>
      <button onClick={()=>set(false)}>Dark</button>
      <button onClick={()=>set(true)}>Light</button>
    </div>
  )
}

export default Left
