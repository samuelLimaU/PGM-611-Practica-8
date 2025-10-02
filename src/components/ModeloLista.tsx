import React, {useEffect, useState} from 'react';
import { fetchModels, Model } from '../service/sketchFabService';

//1 ts

//2 html

//3 css o scss



const ModeloLista: React.FC = () => {
    const [models, setModels] = useState<Model[]>([]);
    useEffect(() => {
        const getModels = async () =>{
            const data = await fetchModels("planet");
            setModels(data);
        };
        getModels();
    }, []);
    return(
        <div>
            <h1>Modelos 3D</h1>
        </div>
            
    );
};

export default ModeloLista;