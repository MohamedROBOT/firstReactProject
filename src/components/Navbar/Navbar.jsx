import React from 'react'
import styles from './Navbar.module.css'
import { NavLink, Link } from 'react-router-dom'
import { useState } from 'react'
export default function Navbar() {
const [isScrolled, setIsScrolled] = useState(false)

const handleScroll = () => {
  if (window.scrollY > 0) {
    setIsScrolled(true)
  } else {
    setIsScrolled(false)
  }
}


window.addEventListener('scroll', handleScroll)
  return (


<nav className={`navbar position-sticky top-0 left-0 z-index-1  navbar-expand-lg navbar-dark text-uppercase ${isScrolled && "pb-1 " }  ${styles['bg-navbar']}`}>
  <div className="container">
    <Link to={''} className="navbar-brand text-uppercase fs-2 fw-bold me-3">Start Framework</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse fw-bold" id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
        <li className="nav-item me-3">
          <NavLink className="nav-link rounded-3" to={''}>Home</NavLink>
        </li>
        <li className="nav-item me-3">
          <NavLink className="nav-link rounded-3" to={'about'}>About</NavLink>
        </li>
        <li className="nav-item me-3">
          <NavLink className="nav-link rounded-3" to={'portfolio'}>Portfolio</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link rounded-3" to={'contact'}>Contact</NavLink>
        </li>
      </ul>
     
    </div>
  </div>
</nav>


  )
}
