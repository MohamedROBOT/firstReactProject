import React, { use } from 'react'
import styles from './Contact.module.css'
import { useState } from 'react'
import Sharedcomponent from '../Sharedcomponent/Sharedcomponent'
export default function Contact() {
const [formData, setFormData] = useState({
  name:"",
  email: "",
  age: "",
  password: ""
});

const handleChange = (e) => {
  setFormData({...formData, [e.target.name]: e.target.value});
}

  return (
    <div className=' my-3' >
      <div className="text-center">
        <h1 className='text-uppercase fw-bold' style={{color: '#2C3E50'}}>conatct section</h1>
      </div>
      <Sharedcomponent bgColor='#2C3E50' color='#2C3E50' />
      <div className="container mb-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <form action="" >
             <div className="position-relative mt-5">
               <input
              className={`${styles.inputStyles}`}
              type="text" id='Email' value={formData.name} name='name' onChange={handleChange} placeholder='userName' />
              {formData.name.length > 0 ? <label htmlFor='fName' className={`opacity-1 ${styles['label-style']}`}>userName</label>: <label htmlFor='fName' className={`${styles['label-hidden']} opacity-0`}></label>}
             </div>
             <div className="position-relative mt-5">
               <input
              className={`${styles.inputStyles}`}
              type="email" id='Email' value={formData.email} name='email' onChange={handleChange} placeholder='Email' />
              
              {formData.email.length > 0 ? <label htmlFor='Email' className={`opacity-1 ${styles['label-style']}`}>Email</label>: <label htmlFor='Email' className={`${styles['label-hidden']} opacity-0`}></label>}
             </div>

              <div className="position-relative mt-5">
               <input
              className={`${styles.inputStyles}`}
              type="text" id='Age' value={formData.age} name='age' onChange={handleChange} placeholder='Age' />
              
              {formData.age.length > 0 ? <label htmlFor='Age' className={`opacity-1 ${styles['label-style']}`}>Age</label>: <label htmlFor='Age' className={`${styles['label-hidden']} opacity-0`}></label>}

              </div>
              

               <div className="position-relative mt-5">
               <input
              className={`${styles.inputStyles}`}
              type="password" id='Age' value={formData.password} name='password' onChange={handleChange} placeholder='Password' />
              
              {formData.password.length > 0 ? <label htmlFor='password' className={`opacity-1 ${styles['label-style']}`}>Password</label>: <label htmlFor='password' className={`${styles['label-hidden']} opacity-0`}></label>}

              </div>

            <button className='btn btn-danger border-0 mt-4' style={{'backgroundColor': '#1ABC9C'}}>Send Message</button>


            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
