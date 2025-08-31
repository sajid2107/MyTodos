import React from 'react'

export default function ContactUs() {
  return (
    <div className='flex justify-center items-center min-h-screen bg-gradient-to-r from-purple-800 via-pink-400 to-red-500 p-4'>
        <div className='w-full max-w-2xl bg-white rounded-2xl shadow-lg '>
          <div className='flex flex-col justify-center items-center gap-2 p-6'>
                     <h1>Cantact Us....</h1>
                <input type="text" className='bg-red-200 w-1/2 rounded-lg' />
                <input type="text" className='bg-red-200 w-1/2 rounded-lg' />
                <input type="text" className='bg-red-200 w-1/2 rounded-lg' />
                <textarea className="w-[300px] h-24 p-3 border-2 border-gray-400 rounded-lg resize-none"
                        placeholder="Type something..."
                ></textarea>
                <button type='submit' className='bg-green-400 w-42 rounded-2xl md:w-20  '>Submit</button>
          </div>
        </div>
    </div>
  )
}
