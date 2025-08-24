import React from 'react'
import styles from './Home.module.css'
import heroImg from '../../assets/Hero-img.svg'
import Sharedcomponent from '../Sharedcomponent/Sharedcomponent'
export default function Home() {
  return (
    <div className='text-center my-5 text-white'>
      <img src={heroImg} alt="Hero-Img" className={`${styles['w-heroImg']} mb-3`} />
      <h1 className='text-uppercase fw-bold'>start Framework</h1>
      <Sharedcomponent bgColor = {'#fff'} color = {'#fff'} />
      <p>Graphic Artist - Web Designer - Illustrator</p>
    </div>
  )
}
