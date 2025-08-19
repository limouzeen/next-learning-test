import React from 'react'

export default function ServerComponent() {

    const items = ['java', 'php', 'C++'];

  return (
    <div>
       <ul>
        {items.map ((item) => (
            <li key={item}>{item}</li>
        ))}
       </ul>
    </div>
  )
}
