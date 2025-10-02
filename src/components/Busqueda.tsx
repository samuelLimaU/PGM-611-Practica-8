import React, { useState } from 'react';

interface BusquedaProps {
    onBuscar: (encontrado: string, palabra: string) => void;

}

const Busqueda: React.FC<BusquedaProps> = ({ onBuscar }) => {
    const [parrafo, setParrafo] = useState<string>('');
    const [palabra, setPalabra] = useState<string>('');


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onBuscar(parrafo, palabra);
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Párrafo: </label>
                <textarea
                    value={parrafo}
                    onChange={(e) => setParrafo(e.target.value)}
                    rows={4}
                    cols={40}
                />
            </div>
            <div>
                <label>Palabra a buscar: </label>
                <input
                    type='text'
                    value={palabra}
                    onChange={(e) => setPalabra(e.target.value)}
                />
            </div>
            <button type='submit'>Buscar</button>
        </form>
    );
};

export default Busqueda;