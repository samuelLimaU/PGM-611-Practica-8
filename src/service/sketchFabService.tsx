import axios from "axios";
import { idText } from "typescript";
export interface Model{
    id: string;
    name: string;
    thumbnail: string;
    viewerUrl: string;

}

const API_URL = "https://api.sketchfab.com/v3/models";

export const fetchModels = async (query: string): Promise<Model[]> => {
    try {
        const response = await axios.get(API_URL,{
            params: {
                q: query,
                type: "models",
                count: 12
            }
        });  
        return response.data.result.map((item: any) => ({
            id: item.iud,
            name: item.name,
            thumbnail: item.thumbnails.images[0].url,
            viewer: item.viewerUrl
        }))
    } catch(error){
        console.error("Error en esta vaina: " ,error);
        return [];
    }
}