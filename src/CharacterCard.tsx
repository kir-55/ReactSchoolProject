import 'bootstrap/dist/css/bootstrap.min.css';


export interface CharacterProps {
  name: string;
  race: string;
  type: string;
  level: number;
  description: string;
  isPublic: boolean;
}

function CharacterCard(character: CharacterProps) {
  return(
    <div className="card">
      <div className="card-body">
        <h2 className="card-title">{character.name}</h2>
        <p className="card-text">Race: {character.race}</p>
        <p className="card-text">Class: {character.type}</p>
        <p className="card-text">Level: {character.level}</p>
        <p className="card-text">Description: {character.description}</p>
        <p className="card-text">Public: {character.isPublic ? 'Yes' : 'No'}</p>
      </div>
    </div>
  );
}

export default CharacterCard;