'use client';


import { useState, useEffect, useRef } from 'react';

export default function Page() {
    const refUsername = useRef<HTMLInputElement>(null);
    const [username, setUsername] = useState('');

    useEffect(() => {
        if (refUsername.current) {
            refUsername.current.focus();
        }
    }, []);

    return (
        <>
            <input type="text" ref={refUsername} value={username} 
            onChange={(e) => setUsername(e.target.value)} />
            <div>ชื่อของคุณคือ :  {username}</div>
        </>
    );
}