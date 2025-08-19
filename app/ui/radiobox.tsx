'use client';
import { useState } from 'react';

export default function RadioBox() {
  const [gender, setGender] = useState<'male' | 'female'>('male');

  return (
  <>
    <fieldset>
      <legend>Gender</legend>

      <label htmlFor="g-male">
        <input
          id="g-male"
          type="radio"
          name="gender"
          value="male"
          checked={gender === 'male'}
          onChange={(e) => setGender(e.currentTarget.value as 'male' | 'female')}
        />
        ชาย
      </label>

      <label htmlFor="g-female">
        <input
          id="g-female"
          type="radio"
          name="gender"
          value="female"
          checked={gender === 'female'}
          onChange={(e) => setGender(e.currentTarget.value as 'male' | 'female')}
        />
        หญิง
      </label>
    </fieldset>

    <div>สิ่งที่คุณเลือกคือ : {gender}</div>
    </>
  );
}
