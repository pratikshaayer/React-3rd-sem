import React from 'react'
import Home from './pages/Home'
import Products from './pages/Products'
import { Routes,Route } from 'react-router'
import Layout from './Layout/Layout'
import Login from './pages/Login'
function App() {
  return (
     <Routes>
      <Route element={<Layout/>}>
      <Route index element={<Home/>}/>
      <Route path='products' element={<Products/>}/>
      <Route path='login' element={<Login/>}/>
      </Route>
    </Routes>
  )
}

export default App
