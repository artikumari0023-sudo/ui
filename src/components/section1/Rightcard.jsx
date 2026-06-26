import React from 'react'
import Rightcardcontent from './rightcardcontent'

const Rightcard = (props) => {
  return (
    <div className=' h-full w-80 shrink-0 overflow-hidden relative rounded-4xl'>
    <img className="w-full h-full  object-cover " src={props.img} alt="card" />
    <Rightcardcontent  id = {props.id+1} tag = {props.tag}/>
    </div>
  )
}

export default Rightcard
