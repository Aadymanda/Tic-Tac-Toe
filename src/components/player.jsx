import {useState} from "react"

export default function Player({name,symbol,isActive}){
    const [iname,setname]=useState(name);
    const [first,second]=useState(false);
    function usename(event){
        setname(event.target.value);
    }
     function check(){
        second(!first);
     }
     let playerName= <span className="player-name">{iname}</span>;

     if(first){
        playerName=<input type="text" required value={iname} onChange={usename}/>
     }
     return(
          <li className={isActive?"active":""}>
            <span className="player">
            {playerName}
            <span className="player-symbol">{symbol}</span>
            </span>
        <button onClick={check}>{first?"Save":"Edit"}</button>
          </li>

     );
}