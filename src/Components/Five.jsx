import React from 'react'
import { useContext } from 'react'
import dataContext from './CreateContext'

function Five() {
    const{name,setName,email,setEmail}=useContext(dataContext)
  return (
    <div>
      <input type="text"
      placeholder='enter your name'
      onChange={(e)=>setName(e.target.value)}/><br/>

      <input type="email"
      placeholder='enter your email'
      onChange={(e)=>setEmail(e.target.value)}/><br/>

      <h2>display</h2>
      <p>Name:{name}</p>
      <p>Email:{email}</p>
     
    </div>

  )
}

export default Five
