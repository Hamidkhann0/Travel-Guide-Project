import React from 'react'

function citylayout({children,info}) {
  return (
    <div className='flex gap-4'>
      {children}
      {info}
    </div>
  )
}

export default citylayout
