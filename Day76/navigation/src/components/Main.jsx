import React from 'react'
import Card from './Card'

const Main = () => {
  return (
    <div style={{display:"grid", gridTemplateColumns:"1fr 1fr 1fr",gap:"20px"}}>
       <Card name="Cooler"/>
       <Card name="AC"/>
       <Card name="PANKHA"/>
       <Card name="FAN"/>
       <Card name="FRIGE"/>
       <Card name="BIKE"/>
        
    </div>
  )
}

export default Main
