import { Link } from "react-router-dom";

export const CharacterCard = ({ character }) => {
  return (
    <Link to={`/character/${character.id}`} className="card">
      <img src={character.image} alt={character.name} className="card-img" style={{width: 150}} />
      <div className="card-body">
        <h3>{character.name}</h3>
        <p>{character.location.name}</p>
      </div>
    </Link>
  );
};
