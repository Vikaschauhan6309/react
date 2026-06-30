import React, { useEffect, useState } from 'react'

const Users = () => {

    const[user,setUser]=useState([])
    const api="https://jsonplaceholder.typicode.com/users"

    useEffect(()=>{
       fetch(api)
       .then((res)=>res.json())
       .then((data)=>
       { 
    console.log(data)
    setUser(data)
       }
)
        
     

    },[])
  return (
    <>
      <h1>Users Data</h1>
      <ul style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",border:"2px solid red"}}>
        {
            user.map((item)=>{
                return <li key={item.id}  style={{border:"2px solid green",margin:"10px"}}>
                    <h1>{item.name}</h1> 
                    <h3>Username:{item.username}</h3>
                    <h3>E-mail:{item.email}</h3>

                
                </li>
            })
        }
      </ul>
    </>
  )
}

export default Users
