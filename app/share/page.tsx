'use client';

import { createContext, useState } from "react";

type Ctx = {
    counter : number;
    setCounter : React.Dispatch<React.SetStateAction<number>>
}

export const DataContext = createContext<Ctx>({
  counter: 0,
  setCounter: () => {}, // dummy เพื่อให้ type ตรง (อย่าใช้ context นอก Provider)
});

import CounterButton from "../components/CounterButton";
import CounterDisplay from "../components/CounterDisplay";

export default function Page() {
    const [counter, setCounter] = useState(0);
  return (
    <>
    <DataContext.Provider value={{counter, setCounter}}>
    <CounterButton/>
    <CounterDisplay/>
    </DataContext.Provider>
    </>
  )
}


