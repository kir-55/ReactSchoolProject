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

    function validateName(name: string) {
        if (name.length < 3) {
            setNameError('Name must be at least 3 characters long');
        }
        else if (name.length > 20) {
            setNameError('Name must be at most 20 characters long');
        }
        else {
            setNameError('');
        }
    }

    function validateLevel(level: number) {
        if (level < 0) {
            setLevelError('Level must be greater than or equal to 0');
        } else {
            setLevelError('');
        }
    }
    
    function validateDescription(description: string) {
        if (description.length < 10) {
            setDescriptionError('Description must be at least 10 characters long');
        } 
        else if (description.length > 200) {
            setDescriptionError('Description must be at most 200 characters long');
        }
        else {
            setDescriptionError('');
        }
    }

    return(
    <form className="form-group" style={{width: '50%'}} onSubmit={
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
        // make sure validation is run at least once
        validateName(name);
        validateLevel(level);
        validateDescription(description);

        if (nameError || levelError || descriptionError) {
            alert('Please fix the errors before submitting');
            return;
        }
        else {
            props.addCharacter(character);
        }
        
    }}>
        <h1>Create a Character</h1>
        <div className="form-group">
            <label className="form-label">Name:</label>
            <input className="form-control" type="text" onBlur={
                (e) => {
                    validateName(e.target.value);
                    setName(e.target.value)
                }
            } />
            {nameError && <p style={{color: 'red'}}>{nameError}</p>}
        </div>
        <div className="form-group">
            <label className="form-label">Race:</label>
            <select className="form-control" onChange={(e) => setRace(e.target.value)}>
                <option value="Human">Human</option>
                <option value="Elf">Elf</option>
                <option value="Dwarf">Dwarf</option>
                <option value="Orc">Orc</option>
            </select>
        </div>

        <div className="form-group">
            <label className="form-label">Class:</label>
            <select className="form-control" onChange={(e) => setType(e.target.value)}>
                <option value="Mele">Mele</option>
                <option value="Ranged">Ranged</option>
                <option value="Magic">Magic</option>
            </select>
        </div>

        <div className="form-group">
            <label className="form-label">Level:</label>
            <input className="form-control" type="number" onChange={
                (e) => {
                    let value = parseInt(e.target.value);
                    validateLevel(value);
                    setLevel(value)
                }
            } />
            {levelError && <p style={{color: 'red'}}>{levelError}</p>}
        </div>

        <div className="form-group">
            <label className="form-label">Description:</label>
            <textarea className="form-control" onChange={(e) => {
                validateDescription(e.target.value);
                setDescription(e.target.value);
            }} />
            {descriptionError && <p style={{color: 'red'}}>{descriptionError}</p>}
        </div>
        <div className="form-group">
            <label className="form-label">Public:</label>
            <input className="form-check-input" type="checkbox" checked={isPublic} onChange={(e) => setPublic(e.target.checked)} />
        </div>

        <input className="btn btn-primary" type="submit" value="Submit" />
    </form>
    );
}

export default CharacterForm;