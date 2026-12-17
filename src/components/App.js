import React, { useState } from "react";
import "./../styles/App.css";

const App = () => {
  const [todo, setTodo] = useState([]);
  const [input, setInput] = useState("");

  function handleClick() {
    setTodo([...todo,input])
  }

  function removeItem(index){
    const newTodo=todo.filter((item,i)=>i!=index)
    setTodo(newTodo)
  }
  return (
    <div style={{textAlign:"center"}}>
      <h3>Todo-List</h3>
      <div className="container-input">
        <input
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
          }}
        />
        <button onClick={handleClick}>Add Todo</button>
      </div>
      <div className="container-data">
          {
            todo.map((item,i)=>{
              return (
                <div className="data" key={i}>
                  <p>{item}</p>
                  <button onClick={()=>removeItem(i)}>delete</button>
                </div>
              )
            })
          }
      </div>
    </div>
  );
};

export default App;
