import React from 'react'

const AcceptTask = ({data}) => {
  
  return (
    <div className="flex-shrink-0 h-full w-[300px] bg-blue-400 p-5  rounded-xl">
        <div className="flex  justify-between items-center ">
          <h3 className="bg-red-600 text-sm py-1 px-3 rounded-lg">{data.title}</h3>
          <h4 className="text-sm"> {data.date}</h4>
        </div>
        <h2 className="mt-5 text-xl font-semibold">{data.category}</h2>
        <p className="text-sm mt-2">{data.description}</p>
        <div className='flex justify-between mt-4'>
            <button className='bg-green-400 px-2 py-1 text-sm rounded-xl'>mark as Completed</button>
            <button className='bg-red-400 px-2 py-1 text-sm rounded-xl'>mark as Failed</button>
        </div>
      </div>
  )
}

export default AcceptTask