import axios from "axios";

export interface Pokemon {
    name: string;
    url: string;
    image: string;
}

const API_URL = "https://pokeapi.co/api/v2/pokemon";

export const fetchPokemons = async (offset = 0, limit = 20): Promise<Pokemon[]> => {
    try {
        const response = await axios.get(API_URL, {
            params: { offset, limit },
        });
            
        console.log("Pokemones extraidos:    " , response.data.results);

        return response.data.results.map((poke: any) => {
            const id = poke.url.split("/").filter(Boolean).pop();
            return {
                name: poke.name,
                url: poke.url,
                image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
            };
        });
        
    } catch (error) {
        console.error("Error cargando Pokémon:", error);
        return [];
    }
};
