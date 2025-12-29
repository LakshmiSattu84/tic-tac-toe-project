import { useState } from "react";

export default function Player({intialName, symbol, isActive, onNameChange }) {
    const [ isEditing, setIsEditing ] = useState(false);
    const [ playerName, setPlayerName ] = useState(intialName);

    function handlePlayerEdit(){
        setIsEditing((prev) => !prev);

        if (isEditing) {
            onNameChange(symbol, playerName);
        }
       
    }

    function handleChange(event) {
        setPlayerName(event.target.value);
    }

    return (
        <li className={isActive ? 'active': undefined}>
            <span className="player">
              { !isEditing && <span className="player-name">{playerName}</span> }
              { isEditing && <input type="text" required value={playerName} onChange={handleChange} /> }
              <span className="player-symbol">{symbol}</span>
            </span>
            <button onClick={handlePlayerEdit}>{isEditing ? 'Save' : 'Edit'}</button>
          </li>
    );
}