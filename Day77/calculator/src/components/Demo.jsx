import React, { useState } from 'react'

const Demo = () => {
    const[data,setData]=useState({
        username:'',
        password:'',
        email:""
    })

    

    const handleForm=(e)=>{
       e.preventDefault()
       console.log(data)
    }
  return (
    <div>
        <form onSubmit={handleForm}>
      USERNAME:<input 
      type="text"
    //   value={val}
      onChange={(e)=>{
        setData({
            ...data,
            username:e.target.value
        })
      }} />
      <br />
      Password:<input 
      type="text"
    //   value={pas}
      onChange={(e)=>setPas(e.target.value)} />
      <br />
      
      E-Mail:<input 
      type="text"
    //   value={email}
      onChange={(e)=>setEmail(e.target.value)} />
            
            <button type='submit'> click me</button>
        </form>
    </div>
  )
}

export default Demo

// import React, { useState } from 'react'

// const Demo = () => {
//     const [user,setUser]=useState({
//         val:'',
//         pas:'',
//         email:""
//     })

//     const handleInput=(e)=>{
//         // let value=e.target.value
//         const{name,value}=e.target
//         setUser((prev)=>(
//             {...prev,
//                 [name]:value
//             }
//         ))
//     }

//     const handleForm=(e)=>{
//        e.preventDefault()
//        console.log( user)
//     }
//   return (
//     <div>
//         <form onSubmit={handleForm}>
//       USERNAME:<input 
//       type="text"
//       name='val'
//       value={user.val}
//       onChange={handleInput} />
//       <br />
//       Password:<input 
//       type="password"
//       name='pas'
//       value={user.pas}
//       onChange={handleInput} />
//       <br />
      
//       E-Mail:<input 
//       type="text"
//       name='email'
//       value={user.email}
//       onChange={
//         handleInput
//       } />
            
//             <button type='submit'> click me</button>
//         </form>
//     </div>
//   )
// }

// export default Demo
