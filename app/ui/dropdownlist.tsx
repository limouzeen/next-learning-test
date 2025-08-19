'use client';

import { useState } from 'react';

export default function DropdownList() {

    const [foodId, setFoodId] = useState<number>(1);
    const [foodList] = useState([
        { id: 1, name: 'Pizza' },
        { id: 2, name: 'Hamburger' },
        { id: 3, name: 'Pasta' },
    ]);

    const selected = foodList.find(f => f.id === foodId)?.name ?? ''



    return(

        <>
        <select  onChange={(e) => setFoodId(Number(e.target.value))}>
            {foodList.map((food) => (
                <option key={food.id} value={food.id}>{food.name}</option>
            ))}
        </select>

        <div>สิ่งที่คุณเลือกคือ {selected}</div>

        </>
    );
}
