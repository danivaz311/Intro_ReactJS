import React, { useState } from 'react';
//librería axios 
import axios from 'axios';

function FormularioRegistro() {
  //arreglos para guardar lo que el usuario escribe
  const [nombre, setNombre] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [correo, setCorreo] = useState('');
  const [cuenta, setCuenta] = useState('');
  const [promedio, setPromedio] = useState('');
  const [pais, setPais] = useState('');

  // función para el botón Limpiar
  const limpiarFormulario = () => {
    // se regresan todos los estados a un texto vacío
    setNombre('');
    setApellidos('');
    setCorreo('');
    setCuenta('');
    setPromedio('');
    setPais('');
  };
  //función para el botón Guardar
const guardarInformacion = async (e) => {
  e.preventDefault();

  if (!nombre || !apellidos || !correo || !cuenta || !promedio || !pais) {
    alert("Por favor, llena todos los campos.");
    return;
  }

  // Usamos URLSearchParams en lugar de un objeto normal.
  // Esto hace que la petición sea "simple" para el navegador y suele saltarse el bloqueo de CORS.
  const params = new URLSearchParams();
  params.append('nombres', nombre);
  params.append('apellidos', apellidos);
  params.append('correo', correo);
  params.append('cuenta', cuenta);
  params.append('promedio', promedio);
  params.append('pais', pais);

  try {
    // Al enviar 'params', Axios cambia el Content-Type a algo que los servidores aceptan más fácil
    const respuesta = await axios.post('https://masksoft.com.mx/register', params);
    
    alert("¡Datos guardados correctamente!");
    limpiarFormulario();
  } catch (error) {
    console.error("Detalle del error:", error);
    alert("Error de conexión. Revisa la consola (F12).");
  }
};

  return (
    <div style={{ padding: '20px' }}>
      <h1>Registro de Alumnos</h1>
      
      <form onSubmit={guardarInformacion}>
        
        <div>
          <label>Nombre(s): </label>
          <input 
            type="text" 
            value={nombre} 
            onChange={(e) => setNombre(e.target.value)} 
          />
        </div>

        <div>
          <label>Apellidos: </label>
          <input 
            type="text" 
            value={apellidos} 
            onChange={(e) => setApellidos(e.target.value)} 
          />
        </div>

        <div>
          <label>Correo: </label>
          <input 
            type="email" 
            value={correo} 
            onChange={(e) => setCorreo(e.target.value)} 
          />
        </div>

        <div>
          <label>No. de Cuenta: </label>
          <input 
            type="text" 
            value={cuenta} 
            onChange={(e) => setCuenta(e.target.value)} 
          />
        </div>

        <div>
          <label>Promedio: </label>
          <input 
            type="number" 
            value={promedio} 
            onChange={(e) => setPromedio(e.target.value)} 
          />
        </div>

        <div>
          <label>País: </label>
          <input 
            type="text" 
            value={pais} 
            onChange={(e) => setPais(e.target.value)} 
          />
        </div>

        {/* Botones */}
        <div style={{ marginTop: '15px' }}>
          <button type="submit">Guardar Información</button>
          <button type="button" onClick={limpiarFormulario} style={{ marginLeft: '10px' }}>
            Limpiar Formulario
          </button>
        </div>
      </form>
    </div>
  );
}

export default FormularioRegistro;