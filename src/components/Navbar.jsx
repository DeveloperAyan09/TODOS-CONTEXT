import React, { useContext } from 'react';
import TodoContext from '../context/TodoContext';

const Navbar = () => {
  const { theme, changeTheme } = useContext(TodoContext);

  return (
   
   
   <nav
      className={`p-3 justify-between relative font-bold text-m ${
        theme ? "bg-gray-800 text-white" : "bg-gray-600 text-white"
      }`}
    >
      <h2 className="text-xl pl-12">React Todo</h2>
      <button
        className={`p-1 rounded-sm absolute bottom-2 right-2 ${
          theme
            ? "border border-gray-600 bg-gray-700 text-white"
            : "border border-gray-400 bg-gray-400 text-white"
        }`}
        onClick={changeTheme}
      >
        Change Theme
      </button>
    </nav>
  );
};

export default Navbar;
