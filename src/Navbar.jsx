import React from 'react'
import { Link, Outlet } from 'react-router'
const Navbar = () => {
  return (
    <>
    <div>
    <Link to='/' >home</Link>
    <Link to='/studentlist' >about</Link>
    <Link to='/login' >login</Link>
    <Link to='/collage' >collage</Link>
    </div>
    <Outlet/>
    </>
  )
}

export default Navbar