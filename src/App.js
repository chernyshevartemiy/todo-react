import './App.css';
import React from "react";
import TodoItem from "./components/TodoItem";
import {nanoid} from 'nanoid';

function App() {
  const [todos, setTodos] = React.useState([{description: "Your first task", isCompleted: false}])
  const [value, setValue] = React.useState("")
  const addTask = () => {
    if (value.trim()) {
      setTodos([...todos, {description: value, isCompleted: false}])
      setValue("")
    }
  }
  const deleteTask = (i) => {
    setTodos(todos.filter((_, index) => {
      if (i !== index) {
        return true
      }
    }))
  }
  const setCompleted = (i) => {
    setTodos(todos.map((todo, index) => {
      if (i === index) {
        return {...todo, isCompleted: !todo.isCompleted}
      }
      return todo;
    }))
  }
  return (
    <div className="App">
      <h1 className="tittle">Todolist</h1>
      <div className="input_block">
        <input value={value} onChange={(e) => setValue(e.target.value)} className="input" type="text" name=""
               id=""/>
        <button onClick={addTask} className="input_block__button">Add task</button>
      </div>
      <ul className="todo_list">
        {todos.map((todo, index) => {
          return (
            <TodoItem deleteTask={deleteTask}
                      key={nanoid()}
                      index={index}
                      description={todo.description}
                      isCompleted={todo.isCompleted}
                      setCompleted={setCompleted}
            />

          )
        })}
      </ul>
    </div>
  );
}

export default App;
