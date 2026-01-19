'use client'
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

function Nav() {
    const pathname = usePathname()
  return (
    <div className='w-full h-[80px] bg-white flex justify-between items-center px-20'>
      <div className='text-2xl font-bold text-black'>
        🌎 Travel Guide
      </div>

      <div>
        <ul className='text-black flex justify-center gap-[30px]'>
            <Link href="/" className={pathname=="/"?"text-blue-500":""}><li>Home</li></Link>
            <Link href="/destinations" className={pathname=="/destinations"?"text-blue-500":""}><li>Destinations</li></Link>
            <Link href="/contact" className={pathname=="/contact"?"text-blue-500":""}><li>Contact</li></Link>
        </ul>
      </div>
    </div>
  )
}

export default Nav
