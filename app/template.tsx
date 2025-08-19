import React from 'react'

export default function Template({children,}: {
    children: React.ReactNode
}) {
  return (

    <div>
        <div className='bg-orange-500 -4 text-amber-50'>Title of  Template</div>
    <div>{children}</div>

    </div>
  )
}
