import { useState } from "react";

let game = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];
export default function GameBoard({onSelect,currPlayer}) {

    const [board,setBoard]=useState(game);
    function Change(rowIndex,colIndex){
        setBoard((prev)=>{
            const newBoard=[...prev.map(inside=>[...inside])];
            newBoard[rowIndex][colIndex]=currPlayer;
            return newBoard;
        }
            
        );  onSelect();

    }
  
  return (
    <ol id="game-board">
      {board.map((row, rowIndex) => (
        <li key={rowIndex}>
          <ol>
            {row.map((col, colIndex) => (
              <li key={colIndex}>
                <button onClick={()=>Change(rowIndex,colIndex)}>{col}</button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
