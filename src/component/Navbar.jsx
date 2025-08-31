import React from 'react'

export default function Navbar() {
  return (
    <nav className='bg-gray-400 flex justify-between items-center p-2 px-4 '>
        <>
          <div>
            <a href="/#">iTask</a>
        </div> 
    <div className='flex  gap-8 mx-9  ' >
        <a href="/#" className='text-lg hover:underline text-green-950'>Home</a>
        <a href="/#" className='text-lg hover:underline text-green-950'>Your Task</a>
        
    </div>
        </>

    </nav>
  )
}
