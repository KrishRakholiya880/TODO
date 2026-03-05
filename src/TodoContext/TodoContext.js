import { createContext, useState } from "react";

export const TodoContext = createContext(null);

const TodoProvider = ({ children }) => {
  const [todo, setTodo] = useState([]);
  const [inputVal, setInputVal] = useState("");

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (inputVal.trim() === "") return;
    setTodo([...todo, inputVal]);
    setInputVal("");
  };

  const handleRemoveTodo = (index) => {
    setTodo(todo.filter((_, i) => i !== index));
  };

  const handleClearTodos = () => {
    setTodo([]);
  };

  return (
    <TodoContext.Provider
      value={{
        todo,
        setTodo,
        inputVal,
        setInputVal,
        handleAddTodo,
        handleRemoveTodo,
        handleClearTodos,
      }}>
      {children}
    </TodoContext.Provider>
  );
};

export default TodoProvider;
