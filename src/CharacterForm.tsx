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

    const [levelError, setLevelError] = useState('');
    const [nameError, setNameError] = useState('');
    const [descriptionError, setDescriptionError] = useState('');

    return(
    <form className="form-group" onSubmit={
    (e)=>{
        e.preventDefault();
        let character: CharacterProps = {
            name: name, 
            race: race,
            type: type,
            level: level,
            description: description,
            isPublic: isPublic
        };
        if (nameError || levelError || descriptionError) {
            alert('Please fix the errors before submitting');
            return;
        }
        else {
            props.addCharacter(character);
        }
        
    }}>
        <div className="form-group">
            <label>Name:</label>
            <input type="text" onBlur={
                (e) => {
                    if (e.target.value.length < 3) {
                        setNameError('Name must be at least 3 characters long');
                    }
                    else if (e.target.value.length > 20) {
                        setNameError('Name must be at most 20 characters long');
                    }
                    else {
                        setNameError('');
                    }
                    setName(e.target.value)
                }
            } />
            {nameError && <p style={{color: 'red'}}>{nameError}</p>}
        </div>
        <div className="form-group">
            <label>Race:</label>
            <select onChange={(e) => setRace(e.target.value)}>
                <option value="Human">Human</option>
                <option value="Elf">Elf</option>
                <option value="Dwarf">Dwarf</option>
                <option value="Orc">Orc</option>
            </select>
        </div>

        <div className="form-group">
            <label>Class:</label>
            <select onChange={(e) => setType(e.target.value)}>
                <option value="Mele">Mele</option>
                <option value="Ranged">Ranged</option>
                <option value="Magic">Magic</option>
            </select>
        </div>

        <div className="form-group">
            <label>Level:</label>
            <input type="number" onChange={
                (e) => {
                    let value = parseInt(e.target.value);
                    if (value < 0) {
                        setLevelError('Level must be greater than or equal to 0');
                    } else {
                        setLevelError('');
                    }
                    setLevel(value)
                }
            } />
            {levelError && <p style={{color: 'red'}}>{levelError}</p>}
        </div>

        <div className="form-group">
            <label>Description:</label>
            <textarea onChange={(e) => {
                if (e.target.value.length < 10) {
                    setDescriptionError('Description must be at least 10 characters long');
                } 
                else if (e.target.value.length > 200) {
                    setDescriptionError('Description must be at most 200 characters long');
                }
                else {
                    setDescriptionError('');
                }
                setDescription(e.target.value);
            }} />
            {descriptionError && <p style={{color: 'red'}}>{descriptionError}</p>}
        </div>
        <div className="form-group">
            <label>Public:</label>
            <input type="checkbox" checked={isPublic} onChange={(e) => setPublic(e.target.checked)} />
        </div>

        <input type="submit" value="Submit" />
    </form>
    );
}

export default CharacterForm;