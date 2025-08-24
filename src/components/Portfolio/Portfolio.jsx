import React from 'react'
import styles from './Portfolio.module.css'
import Sharedcomponent from '../Sharedcomponent/Sharedcomponent'
import { FaPlus } from "react-icons/fa";
import { useState } from 'react'

export default function Portfolio() {

const images = Object.values(import.meta.glob('../../assets//portfolio/*.{jpg,png,jpeg}', {
as: 'url',
eager: true
}))

const imageWithId = images.map((image, index) => {
  return {key: index, img: image}
})

const [openModal, setOpenModal] = useState(false)

const [openImage, setOpenImage] = useState(null)

  return (
    <div className='text-center py-5'>
      <h1 className='text-uppercase fw-bold' style={{'color': '#2C3E50'}}>portfolio component</h1>
      <Sharedcomponent bgColor='#2C3E50' color='#2C3E50' />
      <div className="container">
        <div className="row g-5">
          {imageWithId.map(image => {
            return (
              <div key={image.key} className='col-md-4'>
                <div className={`position-relative ${styles.wrapper}`} onClick={() => {setOpenModal(open => !open); setOpenImage(image.img)}}>
                  <img src={image.img} alt={image.key} className='w-100 rounded-3' />
                  <div className={`position-absolute rounded-3 ${styles.overlay} top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center ${styles.overlay}`}>
                    <FaPlus color='#fff' size={60} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>


{openModal && <div className='position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center' style={{backgroundColor: 'rgba(26, 188, 156, 0.9)', zIndex: 10000000000,}} onClick={() => setOpenModal(close => !close)}  >
  
  <img src={openImage} style={{width: '600px'}} onClick={(e) => e.stopPropagation()} />
  </div>}
      
    </div>
  )
}
