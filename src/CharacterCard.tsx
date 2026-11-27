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
    <div>
      <h2>{character.name}</h2>
      <p>Race: {character.race}</p>
      <p>Class: {character.type}</p>
      <p>Level: {character.level}</p>
      <p>Description: {character.description}</p>
      <p>Public: {character.isPublic ? 'Yes' : 'No'}</p>
    </div>
  );
}

export default CharacterCard;