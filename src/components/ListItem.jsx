import React, { useContext } from 'react'
import TodoContext from '../context/TodoContext'; 

const ListItem = ({ todo }) => {
  const { removeTodo, editTodo } = useContext(TodoContext);

  return (
    <li className='relative border border-black w-full rounded-sm my-4 p-2'>
      <p>id: {todo.id}</p>
      <h2>{todo.text}</h2>
      <span>
        <button
          className='border border-yellow-400 bg-yellow-400 text-white p-1 rounded-sm absolute right-20 bottom-2'
          onClick={() => editTodo(todo)}
        >
          Edit
        </button>
        <button
          className='border border-red-600 bg-red-600 text-white p-1 rounded-sm absolute right-4 bottom-2'
          onClick={() => removeTodo(todo.id)}
        >
          Delete
        </button>
      </span>
    </li>
  )
}

export default ListItem;
