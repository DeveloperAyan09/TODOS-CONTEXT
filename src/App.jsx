import React, { useContext } from 'react';
import Navbar from './components/Navbar';
import Form from './components/Form';
import ListGroup from './components/ListGroup';
import { TodoProvider } from './context/TodoContext';
import TodoContext from './context/TodoContext';

const AppContent = () => {
  const { theme } = useContext(TodoContext);

  return (
    <div
      className={`min-h-screen p-12 ${
        theme ? "bg-[#2C2F33] text-white" : "bg-[#F5F5DC] text-black"
      }`}
    >
      <Form />
      <ListGroup />
    </div>
  );
};

const App = () => {
  return (
    <TodoProvider>
      <Navbar />
      <AppContent />
    </TodoProvider>
  );
};

export default App;
