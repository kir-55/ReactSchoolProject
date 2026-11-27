import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';

import type {CharacterProps} from './CharacterCard';


function CharacterForm(props: {addCharacter: Function}) {
    const [name, setName] = useState('');
    const [race, setRace] = useState('Human');
    const [type, setType] = useState('Mele');
    const [level, setLevel] = useState(0);
    const [description, setDescription] = useState('');
    const [isPublic, setPublic] = useState(true);


    return(
    <form onSubmit={(e)=>{
        e.preventDefault();
        let character: CharacterProps = {
            name: name, 
            race: race,
            type: type,
            level: level,
            description: description,
            isPublic: isPublic

        };
            props.addCharacter(character);
        }}>
        <label>Name:</label>
        <input type="text" onBlur={(e) => setName(e.target.value)} />

        <label>Race:</label>
        <select onChange={(e) => setRace(e.target.value)}>
            <option value="Human">Human</option>
            <option value="Elf">Elf</option>
            <option value="Dwarf">Dwarf</option>
            <option value="Orc">Orc</option>
        </select>

        <label>Class:</label>
        <select onChange={(e) => setType(e.target.value)}>
            <option value="Mele">Mele</option>
            <option value="Ranged">Ranged</option>
            <option value="Magic">Magic</option>
        </select>

        <label>Level:</label>
        <input type="number" onChange={(e) => setLevel(parseInt(e.target.value))} />

        <label>Description:</label>
        <textarea onChange={(e) => setDescription(e.target.value)} />

        <label>Public:</label>
        <input type="checkbox" checked={isPublic} onChange={(e) => setPublic(e.target.checked)} />

        <input type="submit" value="Submit" />
    </form>
    );
}

export default CharacterForm;