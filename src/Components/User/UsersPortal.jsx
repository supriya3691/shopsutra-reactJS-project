import React from 'react'
import Navbar from '../Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from '../Pages/Home'

const UsersPortal = () => {
  return (
    <>
    <div>
      <Navbar/>
      <Routes>
        <Route element={<Home/>}/>
        {/* <Route element={} /> */}
      </Routes>
    </div>
    </>
  )
}

export default UsersPortal
