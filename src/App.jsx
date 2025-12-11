import Player from "./components/player";
import GameBoard from "./components/GameBoard";
import {useState} from "react";
function App() {
  const [activePlayer,setPlayer]=useState("x");
  function Selection(){
    setPlayer((prev)=>prev==="x"?"o":"x");
  }
  return (
    <main>
      <div id="game-container">
        <ol id="players">
          <Player name="player 1" symbol="x" isActive={activePlayer==="x"}/>
          <Player name="player 2" symbol="o" isActive={activePlayer==="o"} />
        </ol>
        <GameBoard onSelect={Selection} currPlayer={activePlayer} />
      </div>
    </main>
  );
}

export default App;
