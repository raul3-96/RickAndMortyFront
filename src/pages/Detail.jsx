import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchCharacterById, fetchLocationByUrl,fetchMultipleCharacters   } from "../services/rickAndMortyApi";
import { CharacterDetail } from "../components/CharacterDetail";

const Detail = () => {
  const { id } = useParams();
  const [character, setCharacter] = useState(null);
  const [sameLocation, setSameLocation] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCharacter();
  }, [id]);

  const loadCharacter = async () => {
      try {
        const _char = await fetchCharacterById(id);
        setCharacter(_char);

        if (_char.location?.url) {
          const location = await fetchLocationByUrl(_char.location.url);
          const residents = location.residents
            .filter((url) => !url.endsWith(`/${id}`))
            .slice(0, 10); // limitamos a 10

          if (residents.length) {
            const characters = await fetchMultipleCharacters(residents);
            setSameLocation(Array.isArray(characters) ? characters : [characters]);
          }
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

  if (loading) return <p>Cargando...</p>;
  if (!character) return <p>No encontrado</p>;

  return (
    <CharacterDetail character={character} sameLocation={sameLocation} />
  );
};

export default Detail;
