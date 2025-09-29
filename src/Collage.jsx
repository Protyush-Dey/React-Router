import React from 'react'
import { Link, NavLink, Outlet } from 'react-router'
const Collage = () => {
  return (
    <div>
    <NavLink  to='subject' >subject</NavLink>
    <NavLink to='student' >student</NavLink>
    <NavLink to='teacher' >teacher</NavLink>
    <Outlet/>
    </div>
  )
}

export default Collage