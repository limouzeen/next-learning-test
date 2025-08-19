'use client';

import { useState } from 'react';

import React from 'react'

export default function Page() {

    const [name, setName] = useState<string>('');
  return (

    <>
    <span className='text-3xl'>สวัสดีค่ะ ทุกคน ^0^</span>
    <span>Your Name: </span>
    <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
    {name == 'admin' ? <div>Welcome</div> : <div> </div>}
    </>
  )
}
