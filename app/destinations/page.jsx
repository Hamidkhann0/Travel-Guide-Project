'use client'
import React from 'react'
import { useRouter } from 'next/navigation'


function destinations() {
  const router = useRouter();
  const destinations = [
    "Paris",
    "NewYork",
    "Tokyo",
  ];

  return (
    <div className='flex justify-center items-center w-full h-screen flex-col gap-4'>
      <div className='font-bold text-2xl'>
        Choose your favorite destination and explore the world with us!
      </div>
      <div>
        {destinations.map((destination,idx) => (
          <div key={idx} className='text-white font-bold text-2xl flex justify-center items-center m-4 rounded-2xl w-60 h-20 bg-gray-500 hover:bg-gray-800 cursor-pointer' onClick={() => router.push(`/destinations/${destination.toLowerCase()}`)}>
            {destination}
          </div>
        ))}
      </div>
    </div>
  )
}

export default destinations
