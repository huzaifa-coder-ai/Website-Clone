import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'
import './Sidebar.css'

const Navbar = () => {

  const [isToggle, setisToggle] = useState(false)


  const toggleSidebar = () => { 

   
    setisToggle(!isToggle)
   }

  return (
    <>
    <nav>
        <h1>INVESTBOOST</h1>
        <ul>
            <Link className='link' to='/'>Home</Link>
            <Link className='link' to='/services'>Services</Link>
            <Link className='link' to='/news'>News</Link>
            <Link className='link' to='/about'>About</Link>
            <Link className='link' to='/contact'>Contact</Link>
            <i onClick={toggleSidebar}  className="fa-solid fa-bars"></i>
        </ul>
    </nav>
    {isToggle && (<div className='side-container'>
      <i id='close' onClick={toggleSidebar} class="fa-solid fa-xmark"></i>
      <h1>INVESTBOOST</h1>
    <ul>
            <Link className='side-links' to='/'>Home</Link>
            <Link className='side-links' to='/services'>Services</Link>
            <Link className='side-links' to='news'>News</Link>
            <Link className='side-links' to='/about'>About</Link>
            <Link className='side-links' to='/contact'>Contact</Link>
        </ul>
        <div className='box2'>
          <i id='bar' className="fa-solid fa-arrow-up"></i>
          <h2>Let's Shape The Future Of Your Investments!</h2>
          <p>Natoque iaculis cursus augue urna commodo aptent morbi tortor porttitor quis ornare.</p>
          <button className='side-btn'>Start Now<i  className="fa-solid fa-arrow-up"></i></button>
        </div>
    </div>)}
    </>
  )
}

export default Navbar