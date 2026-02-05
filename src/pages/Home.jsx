import { useState } from "react";
import { fetchCharacters } from "../services/rickAndMortyApi";
import { useFetch } from "../hooks/useFetch";
import { CharacterCard } from "../components/CharacterCard";
import { SearchCard } from "../components/SearchCard";

const Home = () => {
    const [filters, setFilters] = useState({});
  
    const { data, loading, error } = useFetch(fetchCharacters, filters);

    const handleSearch = (searchFilters) => {
        setFilters((prev) => ({ ...prev, ...searchFilters }));
    };

    if (loading) return <p>Cargando personajes...</p>;
    if (error) return <p>Ocurrió un error: {error.message}</p>;
    if (!data || !data.results) return <p>No se encontraron personajes</p>;

    return (
    <div>
        <h1>Personajes Rick and Morty</h1>

        <SearchCard onSearch={handleSearch} info={data.info} filters={filters} />

        <div className="character-grid">
        {data.results.map((character) => (
            <CharacterCard key={character.id} character={character} />
        ))}
        </div>
    </div>
    );
  
};

export default Home;
