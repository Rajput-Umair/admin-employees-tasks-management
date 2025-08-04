import React from 'react'

const Header = ({data,logout}) => {
  
  const logOut = ()=>{
    localStorage.setItem('loggedInUser','')
    logout("")
    
    
  }
  
  return (
    <div className='flex justify-between items-end '>
        <h1 className='text-2xl font-medium'>Hello <br /> <span className='text-3xl font-semibold'> {data.firstName}👋 </span> </h1>
        <button onClick={logOut} className='bg-red-600 text-lg font-bold text-white rounded-lg px-5 py-2'> Logout</button>
    </div>
  )
}

export default Header