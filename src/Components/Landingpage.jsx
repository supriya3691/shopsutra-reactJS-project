import React from 'react'
import { useState } from 'react'
import Admin from './Admin/Admin'
import UsersLogin from './User/UsersLogin'

const Landingpage = () => {
    let[bool, setBool] = useState(true)
    let handleBool = () =>{
        setBool(!bool)
    }
  return (
    <div>
        <div className="landing-page">
            <h1>Shop Sutra</h1>
            <div className="container">
                <div className="btnbox">
                    <button onClick={handleBool} className={bool ? 'lft' :'ryt'}>
                        {bool?"admin login":"user login"}
                    </button>
                </div>
                <div className="formbox">
                   {bool?<Admin/>:<UsersLogin/>} 
                </div>
            </div>
        </div>
    </div>
  )
}

export default Landingpage
