import React, { useState } from 'react'

import Nav from './components/Nav'
import Home from './components/Home'
import Reg from './components/Reg'
import Login from './components/Login'
import Disp from './components/Disp'
import Logout from './components/Logout'
import "./App.css"
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Hal from './components/Hal'
import Edit from './components/Edit'
import Ct from './components/Ct'

const App = () => {
  let [store,setStore]=useState({"token":"","name":""})
  let updstore=(obj)=>{
    setStore({...store,...obj})
  }
  let obj={"store":store,"updstore":updstore}
  return (
   <BrowserRouter>
   <Ct.Provider value={obj}>
   <Nav/>
   <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/reg' element={<Reg/>}/>
    <Route path='/login' element={<Login/>}/>
    <Route path='/disp' element={<Disp/>}/>
    <Route path='/edit' element={<Edit/>}/>
    <Route path='/logout' element={<Logout/>}/>
    <Route path='/hal' element={<Hal/>}/>
   </Routes>
   </Ct.Provider>
   </BrowserRouter>
  
  )
}

export default App