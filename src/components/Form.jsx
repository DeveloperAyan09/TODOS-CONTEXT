import React, { useContext, useEffect, useState } from "react";
import TodoContext from "../context/TodoContext";

const Form = () => {
  const { addTodo, edit, updateTodo } = useContext(TodoContext);
  const [text, setText] = useState("");

  
  useEffect(() => {
    if (edit.isEdit) {
      setText(edit.todo.text);
    }
  }, [edit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    if (edit.isEdit) {
      updateTodo(edit.todo.id, text); 
    } else {
      addTodo(text);
    }
    setText("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border p-2 rounded"
    >
      <input
        type="text"
        className="w-full p-2 border mb-3 text-white"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter Your Task"
      />
      <button
        type="submit"
        className="w-full p-2 bg-blue-700 text-white rounded"
      >
        {edit.isEdit ? "Update" : "Save"}
      </button>
    </form>
  );
};

export default Form;
