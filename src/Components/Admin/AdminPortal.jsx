import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Products from '../Pages/Products'
import Home from '../Pages/Home'
import Navbar from '../Navbar'
import About from '../Pages/About'
import ViewMore from '../Pages/ViewMore'
import AddProduct from './AddProduct'
import AddUsers from './AddUsers'
import ShowUsers from './ShowUsers'

const AdminPortal = () => {
  return (
    <>
    <Navbar/>
      <Routes>
        <Route element={<Home/>} path='/'/>
        <Route element={<Products/>} path='/products' />
        <Route element={<About/>} path='/about'/>
        <Route element={<ViewMore/>} path='/viewmore/:id'/>
        <Route element={<AddProduct/>} path='/addproducts'/>
        <Route element={<AddUsers/>} path='/addusers' />
        <Route element={<ShowUsers/>} path='/showusers' />
      </Routes>
    </>
  )
}

export default AdminPortal
