import React, { useContext } from "react";
import TodoContext from "../context/TodoContext";

const ListGroup = () => {
  const { todos, removeTodo, editTodo } = useContext(TodoContext);

  return (
    <div className="max-w-lg mx-auto mt-6 space-y-2">
      {todos.map((todo) => (
        <div
          key={todo.id}
          className="p-3 border flex justify-between items-center rounded"
        >
          <span>id: {todo.id} <br /> {todo.text}</span>
          <div className="space-x-2">
            <button
              className="bg-yellow-400 text-black px-2 py-1 rounded"
              onClick={() => editTodo(todo)}
            >
              Edit
            </button>
            <button
              className="bg-red-500 text-white px-2 py-1 rounded"
              onClick={() => removeTodo(todo.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ListGroup;
