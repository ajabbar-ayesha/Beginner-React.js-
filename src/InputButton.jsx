import React, { useState } from "react";

const FruitList = () => {
  const [fruits, setFruits] = useState(["Apple", "Banana", "Orange"]);
  const [newFruit, setNewFruit] = useState("");

  const handleAddFruit = () => {
    if (newFruit.trim() !== "") {
      setFruits([...fruits, newFruit]);
      setNewFruit(""); 
    }
  };

  return (
    <div>
      <h2>Fruit List</h2>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
      
      <input
        type="text"
        value={newFruit}
        onChange={(e) => setNewFruit(e.target.value)}
        placeholder="Add a new fruit"
      />
      <button onClick={handleAddFruit}>Add Fruit</button>
    </div>
  );
};

export default FruitList;
