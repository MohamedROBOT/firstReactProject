import React from 'react'
import styles from './About.module.css'
import Sharedcomponent from '../Sharedcomponent/Sharedcomponent'
export default function About() {
  return (
<div className="p-5">
      <div className='text-center my-5 p-5 text-white'>
      <h1 className='text-uppercase fw-bold mb-3'>about component</h1>
      <Sharedcomponent bgColor='#fff' color='#fff'/>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-5 text-start">
            <p>
              Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
            </p>
          </div>
          <div className="col-md-5 text-start">
            <p>
              Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
            </p>
          </div>
        </div>
      </div>
    </div>
</div>
  )
}
