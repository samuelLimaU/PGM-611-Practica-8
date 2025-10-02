import React, { useState } from 'react';
import './App.css';
import Busqueda from './components/Busqueda';
import BusquedaResult from './components/BusquedaResult';

const App: React.FC = () => {
  const [pos, setPos] = useState<number>(-1);
  const [encontrado, setEncontrado] = useState<boolean>(false);


  const existePalabra = (palabras: string[], palabra: string): boolean => {
    let izq = 0;
    let der = palabras.length - 1;
    while (izq <= der) {
      const mid = Math.floor((izq + der) / 2);
      if (palabras[mid] === palabra) {
        return true;
      } else if (palabras[mid] < palabra) {
        izq = mid + 1;
      } else {
        der = mid - 1;
      }
    }
    return false;
  };


  const posicionPalabra = (palabras_og: string[], palabra: string): number => {
    for (let i = 0; i < palabras_og.length; i++) {
      if (palabras_og[i] === palabra) {
        return i+1;
      }
    }
    return -1;
  };

  const handleBusqueda = (parrafo: string, palabra: string) => {
    const palabras_og = parrafo.split(' ');
    setPos(posicionPalabra(palabras_og, palabra));
    const palabras = parrafo.split(' ').sort();
      (existePalabra(palabras, palabra));
  };

  return (
    <div className='app_main'>
      <h1>Buscar texto</h1>
      <Busqueda onBuscar={handleBusqueda} />
      <BusquedaResult pos={pos} encontrado={encontrado} />
    </div>
  );
}

export default App;