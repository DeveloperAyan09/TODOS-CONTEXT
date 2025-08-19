import { createContext, useState } from "react";

const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState([
    { id: 1, text: "wake-up" },
    { id: 2, text: "eat" },
    { id: 3, text: "code" },
    { id: 4, text: "sleep" },
    { id: 5, text: "repeat" },
  ]);

  const [theme, setTheme] = useState(true);
  const changeTheme = () => setTheme((prev) => !prev);

  const addTodo = (text) => {
    setTodos([{ id: crypto.randomUUID(), text }, ...todos]);
  };

  const removeTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const [edit, setEdit] = useState({
    todo: {},
    isEdit: false,
  });

  const editTodo = (todo) => {
    setEdit({
      todo,
      isEdit: true,
    });
  };

  const updateTodo = (id, updatedText) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: updatedText } : todo
      )
    );
    setEdit({ todo: {}, isEdit: false }); // exit edit mode
  };

  return (
    <TodoContext.Provider
      value={{
        todos,
        edit,
        theme,
        addTodo,
        removeTodo,
        editTodo,
        updateTodo,
        changeTheme,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};

export default TodoContext;
