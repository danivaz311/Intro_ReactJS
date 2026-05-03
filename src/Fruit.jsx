// src/Fruit.js
import React from 'react';

// El componente recibe "name" a través de las props
function Fruit({ name }) {
  return (
    <h3>{name}</h3>
  );
}

export default Fruit;