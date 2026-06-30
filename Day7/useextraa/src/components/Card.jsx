import React from 'react'

const Card = ({key,title,status}) => {
  return (
    <>
      <li key={key} style={{border:"2px solid red",backgroundColor:"antiquewhite",borderRadius:"20px" ,height:"120px",padding:"10px"}}>
                <h1>{title}</h1>

                {status ?  <h3 style={{color:"green"}}>Task completed</h3>:<h3 style={{color:"red"}}>Task Not completed</h3>}
                 
            </li>
    </>
  )
}

export default Card
