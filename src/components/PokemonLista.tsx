import React, { useEffect, useState } from "react";
import { fetchPokemons, Pokemon } from "../service/pkmService";

const PokemonLista: React.FC = () => {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [page, setPage] = useState(0);
  const limit = 20;

  useEffect(() => {
    const getPokemons = async () => {
      const data = await fetchPokemons(page * limit, limit);
      setPokemons(data);
    };
    getPokemons();
  }, [page]);

  return (
    <div className="pokemon-container">
      <h1 className="titulo">Pokédex</h1>

      <div className="grid-pokemon">
        {pokemons.map((poke) => (
          <div key={poke.name} className="card-pokemon">
            <img src={poke.image} alt={poke.name} className="card-imagen" />
            <h2 className="card-titulo">{poke.name}</h2>
          </div>
        ))}
      </div>
      <div className="paginacion">
        <button
          disabled={page === 0}
          onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
        >
           Anterior
        </button>
        <span>Página {page + 1}</span>
        <button onClick={() => setPage((prev) => prev + 1)}>Siguiente</button>
      </div>
    </div>
  );
};

export default PokemonLista;
