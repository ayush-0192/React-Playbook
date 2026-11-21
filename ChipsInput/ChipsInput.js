import React, { useState } from 'react';
import './styles.css'
function ChipsInput() {
  const [input, setInput] = useState('');
  const [chips, setChips] = useState([])

  const handleKeyDown = (e) => {
   // console.log(Hi)
    if (e.key !== 'Enter') return;

    const val = input.trim();
    if (!val) return;

    setChips((prev) => {
      const exists = prev.some((chip) =>
        chip.toLowerCase() === val.toLowerCase()
      );
      if (exists) prev;
      return [...prev, val];
    });

    //console.log(chips)
    setInput('')
    
  };

  const removeChip = (chipToRemove) => {
    setChips((prev) => prev.filter(
      (chip) => chip !== chipToRemove
    ));
  }
  

  return (
    <div className='main-container'>
      <h2>Chips Input</h2>
      <input
        type="text" 
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type a chip and press tag"
        className="input"
      />

      <div className="chips-container">
      {
        chips.map((chip) => (
          <span className="chips" key={chip}>
            {chip}
            <button type = 'button' onClick={() => removeChip(chip)}>
              X
            </button>
          </span>
        ))
        }
      </div>

    </div>
  );
}

export default ChipsInput;