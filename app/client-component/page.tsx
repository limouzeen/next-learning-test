'use client';

import { useState } from 'react'

export default function ClientComponent() {

    const [items] = useState(['java', 'php', 'C++']);

  return (
    <div>
        <ul>
            {items.map((item) => (
                <li key={item}>{item}</li>
            )) }
        </ul>
    </div>
  )
}
