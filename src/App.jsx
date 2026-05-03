// src/App.js
import React, { Component } from 'react';
import Fruit from './Fruit';

class App extends Component {
  constructor(props) {
    super(props);
    // En los componentes de clase, el estado se define dentro del constructor
    this.state = {
      fruits: ['Manzana', 'Plátano', 'Naranja', 'Mango', 'Sandía']
    };
  }

  render() {
    return (
      <div style={{ fontFamily: 'system-ui, sans-serif', padding: '20px' }}>
        <h1>Mi Lista de Frutas (Class Component)</h1>
        
        {/* Para acceder al estado, debemos usar "this.state" */}
        {this.state.fruits.map((fruit, index) => (
          <Fruit key={index} name={fruit} />
        ))}
      </div>
    );
  }
}

export default App;