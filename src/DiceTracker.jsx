import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

export default function DiceTracker() {
  const [rolls, setRolls] = useState([]);
  const [input, setInput] = useState('');

  const handleAddRoll = () => {
    const roll = parseInt(input);
    if (roll >= 1 && roll <= 12) {
      setRolls([...rolls, roll]);
    }
    setInput('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddRoll();
    }
  };

  const data = Array.from({ length: 11 }, (_, i) => i + 2).map(num => ({
    value: num,
    count: rolls.filter(r => r === num).length
  }));

  return (
    <div>
      <h1>Dice Tracker</h1>
      <input
        type="number"
        min="1"
        max="12"
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={handleKeyPress}
        placeholder="Enter roll (2–12)"
      />
      <button className="add-roll-btn" onClick={handleAddRoll}>
        Add Roll
      </button>

      <h2>History</h2>
      <p>{rolls.join(', ') || 'No rolls yet'}</p>

      <h2>Statistics</h2>
      <BarChart width={500} height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="value" label={{ value: "Roll", position: "insideBottom", offset: -5 }} />
        <YAxis allowDecimals={false} label={{ value: "Occurrences", angle: -90, position: "insideLeft" }} />
        <Tooltip />
         {/* <Legend /> */}
        <Bar dataKey="count" fill="#8884d8"  /> 
      </BarChart>
    </div>
  );
}
