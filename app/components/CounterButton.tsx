'use client';


import { useContext } from 'react';
import { DataContext } from '../share/page';

import React from 'react'

export default function CounterButton() {
    
    const {counter, setCounter} = useContext(DataContext)
    const handleClick = () => {
        setCounter(counter + 1);
    }

  return (
    <>
    <button type="button" onClick={handleClick}>Increment Count</button>
    </>
  )
}
