import React from "react";

function TodoItem({description, isCompleted, index, deleteTask, setCompleted}) {

  return (
    <li className="todo_item">
      <div
        className={isCompleted ? "todo_item__description_inactive" : "todo_item__description"}>{index + 1}. {description}{isCompleted}</div>
      <div className="todo_item__status">
        <button onClick={() => setCompleted(index)} className="todo_item__button">✅</button>
        <button onClick={() => deleteTask(index)} className="todo_item__button">❌</button>
      </div>
    </li>
  )
}

export default TodoItem