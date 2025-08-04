import React from 'react'

const CompleteTask = ({data}) => {
  return (
    <div className="flex-shrink-0 h-full w-[300px] bg-blue-400 p-5  rounded-xl">
        <div className="flex  justify-between items-center ">
          <h3 className="bg-red-600 text-sm py-1 px-3 rounded-lg"> {data.title}</h3>
          <h4 className="text-sm"> {data.date}</h4>
        </div>
        <h2 className="mt-5 text-xl font-semibold">{data.category}</h2>
        <p className="text-sm mt-2">{data.description}</p>
        <div className='mt-2'>
            <button className='w-full bg-green-400 rounded-xl'>Completed</button>

        </div>
      </div>
  )
}

export default CompleteTask