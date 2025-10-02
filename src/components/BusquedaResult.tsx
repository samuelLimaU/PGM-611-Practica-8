import React from 'react';

interface BusquedaResultProps {
    pos: number;
    encontrado: boolean;
}

const BusquedaResult: React.FC<BusquedaResultProps> = ({ pos, encontrado }) => {
    return (
        <div>
            <h2 className='res'>Posición: {pos}</h2>
            <h2 className='res'>¿Encontrado?: {encontrado ? 'Sí' : 'No'}</h2>
        </div>
    );
};

export default BusquedaResult;