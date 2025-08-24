import React from 'react'
import styles from './Sharedcomponent.module.css'
import { FaStar } from 'react-icons/fa'
export default function Sharedcomponent({bgColor, color}) {
  return (
    <div className='d-flex gap-3 mb-3 justify-content-center align-items-center'>
      <div style={{backgroundColor: bgColor , height: '4px', width: '80px'}}></div>
      <FaStar size={18} color={color}/>
      <div style={{backgroundColor: bgColor , height: '4px', width: '80px'}}></div>
    </div>
  )
}


