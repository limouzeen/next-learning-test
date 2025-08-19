'use client';

import { useState } from 'react';

//ใน Next.js 13+ (JSX runtime อัตโนมัติ) ไม่จำเป็นต้อง import React แล้ว
import React from 'react'

export default function Checkbox() {

    const [javaChecked, setJavaChecked] = useState(false);
    const [phpChecked, setPhpChecked] = useState(false);
    const [csChecked, setCsChecked] = useState(false);


    const handleJavaChange = () => {
        setJavaChecked(!javaChecked);
    }
    const handlePhpChange = () => {
        setPhpChecked(!phpChecked);
    }
    const handleCsChange = () => {
        setCsChecked(!csChecked);
    }

  return (
    <>
    <input type="checkbox" checked={javaChecked} onChange={handleJavaChange}/>{' '}JAVA
    <input type="checkbox" checked={phpChecked} onChange={handlePhpChange}/>{' '}PHP
    <input type="checkbox" checked={csChecked} onChange={handleCsChange}/>{' '}C#

    <div>Your Selected Items</div>
    <div>{javaChecked ? 'JAVA' : ''}</div>
    <div>{phpChecked ? 'PHP' : ''}</div>
    <div>{csChecked ? 'C#' : ''}

    </div>
    </>
  )
}
