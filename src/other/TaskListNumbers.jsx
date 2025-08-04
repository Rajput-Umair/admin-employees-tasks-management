import React from 'react'

const TaskListNumbers = ({data}) => {
  return (
    <div className='flex   mt-10 gap-5 justify-between '>
        <div className='py-6 px-9 rounded-xl w-[45%] bg-red-400'>
        
        <h2 className='text-3xl font-semibold'>{data.taskCounts.newTask}</h2>
        <h3 className='text-lg font-medium'>New Task</h3>
        </div>
        <div className='py-6 px-9 rounded-xl w-[45%] bg-blue-400'>
        
        <h2 className='text-3xl font-semibold'>{data.taskCounts.active}</h2>
        <h3 className='text-lg font-medium'>active Task</h3>
        </div>
        <div className='py-6 px-9 rounded-xl w-[45%] bg-green-400'>
        
        <h2 className='text-3xl font-semibold'>{data.taskCounts.completed}</h2>
        <h3 className='text-lg font-medium'>completed Task</h3>
        </div>
        <div className='py-6 px-9 rounded-xl w-[45%] bg-yellow-400'>
        
        <h2 className='text-3xl font-semibold'>{data.taskCounts.failed}</h2>
        <h3 className='text-lg font-medium'>failed Task</h3>
        </div>
    </div>
  )
}

export default TaskListNumbers