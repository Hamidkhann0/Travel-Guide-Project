'use client'
import { useParams } from 'next/navigation'
import React from 'react'
import parisimg from '../../../assets/paris.avif'
import newyorkimg from '../../../assets/newyork.jpeg'
import tokyoimg from '../../../assets/tokyo.jpg'
import Image from 'next/image'

function page(params) {
  const {city} = useParams();
  return (
    <div className='w-[50%]'>
      {city} Page
      {city === 'paris' && <Image src={parisimg} width={500} height={400} alt="Paris" />}
      {city === 'newyork' && <Image src={newyorkimg} width={500} height={400} alt="New York" />}
      {city === 'tokyo' && <Image src={tokyoimg} width={500} height={400} alt="Tokyo" />}
    </div>
  )
}

export default page
