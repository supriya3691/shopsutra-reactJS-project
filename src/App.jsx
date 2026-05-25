import React from 'react'
import './App.css'
import './assets/styles/myappdesign.css'
import { Route , Routes } from "react-router-dom";
import Landingpage from './Components/Landingpage'
import AdminPortal from './Components/Admin/AdminPortal';
import UsersPortal from './Components/User/UsersPortal';

const App = () => {
  return (
    <>
      <div className="ShopSutra">
        <Routes>
          <Route element={<Landingpage/>} path='/'/>
          <Route element={<AdminPortal/>} path='/adminportal/*'/>
          <Route element={<UsersPortal/>} path='/userportal/*'/>
        </Routes>
      </div>
    </>
  )
}

export default App
