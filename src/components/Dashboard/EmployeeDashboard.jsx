import React from 'react'
import Header from '../../other/Header'
import TaskListNumbers from '../../other/TaskListNumbers'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = ({data,logout}) => {
 
  
  return (
    <div className='p-10 bg-[#1C1C1C] h-screen w-screen'>
        <Header data={data} logout={logout}/>
        <TaskListNumbers data={data}/>
        <TaskList data={data}/>
    </div>
  )
}

export default EmployeeDashboard