import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const Navbar = () => {
// let[menu, setMenu]=useState();
let navigate = useNavigate();

  let handlelogout = ()=>{
    localStorage.removeItem("users");
    navigate("/",{replace:true});
  }
  return (
    <div className='navbar'>
        <div className='logo'>
         ShopSutra
        </div>
        <div className="links">
          <ul>
        <li>
          <NavLink to='/adminportal'>Home</NavLink>
        </li>

        <li>
          <NavLink to='/adminportal/products'>products</NavLink>
          </li>
        <li>
          <NavLink to='/adminportal/about'>About</NavLink>
        </li>
        <li>
          <NavLink to='/adminportal/addusers' >Add-users</NavLink>
        </li>
        <li>
          <NavLink to='/adminportal/addcart' >Add-cart</NavLink>
        </li>
        <li>
          <button onClick={handlelogout}>Logout</button>
        </li>
      </ul>
        </div>
      
    </div>
  )
}

export default Navbar
