import React, { useEffect, useState } from 'react'

const Characters = () => {

    const[data,setData]=useState([])
    const api="https://hp-api.onrender.com/api/characters"

    useEffect(()=>{
      fetch(api)
      .then((res)=>res.json())
      .then((d)=>{
      console.log(d)
      setData(d.slice(0,20))
    })
    },[])
    
         
  return (
    <>
     <ul style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",border:"2px solid red",width:"100vw"}}>
        {
            data.map((item)=>{
                return <li key={item.id}  style={{ margin:"5px",height:"400px",width:"500px",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center"}} >
                   <h1 style={{textDecoration:"underline"}}>{item.name}</h1>
                   <img src={item.image} alt='not found' style={{border:"2px solid green",height:"300px",width:"300px"}}/>
                   <p><b>{item.dateOfBirth}</b></p>
                </li>  
            })
        }
    </ul>  
    </>
  )
}

export default Characters
