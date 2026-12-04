import 'bootstrap/dist/css/bootstrap.min.css';
import './CharacterCard.tsx';
import CharacterForm from './CharacterForm.tsx';
import { useState } from 'react';
import type { CharacterProps } from './CharacterCard.tsx';
import CharacterCard from './CharacterCard.tsx';


function App(){
  const [characters, setCharacters] = useState<CharacterProps[]>([]);



  return(
    <div className="container">
      <CharacterForm addCharacter={(c: CharacterProps) => {setCharacters(prev => prev?.concat(c))}}/>
      <hr />
      {
        characters?.map(character => {
          return <CharacterCard name={character.name} race={character.race} type={character.type} isPublic={character.isPublic} level={character.level} description={character.description}/>
        })
      }
      
    </div>
  );
}

export default App
