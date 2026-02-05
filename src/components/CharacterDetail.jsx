import { CharacterCard } from "./CharacterCard";

export const CharacterDetail = ({ character, sameLocation }) => {
  return (
    <div className="detail-container">
      <img src={character.image} alt={character.name} />
      <h2>{character.name}</h2>
      <p><strong>Estado:</strong> {character.status}</p>
      <p><strong>Especie:</strong> {character.species}</p>
      <p><strong>Tipo:</strong> {character.type || "Desconocido"}</p>
      <p><strong>Género:</strong> {character.gender}</p>
      <p><strong>Ubicación:</strong> {character.location.name}</p>

      <h3>Otros personajes en el mismo planeta:</h3>
      
      <div className="character-grid">
            {sameLocation.map((char) => (
              <CharacterCard key={char.id} character={char} />
            ))}
          </div>
    </div>
  );
};
