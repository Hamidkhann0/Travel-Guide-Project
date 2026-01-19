'use client'
import React from 'react'
import { useParams } from 'next/navigation'

function page() {
    const {city} = useParams();
  return (
    <div className='w-[50%]'>
      {city} city is best city to visit.
    </div>
  )
}

export default page
