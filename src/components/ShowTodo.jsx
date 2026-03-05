import React, { useContext } from "react";
import { TodoContext } from "../TodoContext/TodoContext";

const ShowTodo = ({ value, index }) => {
  const { handleRemoveTodo } = useContext(TodoContext);
  return (
    <div>
      <div className="flex justify-between items-center">
        <p className="text-xl">
          {index + 1} : {value}
        </p>
        <button onClick={() => handleRemoveTodo(index)} className="p-2">
          <i className="fa-solid fa-trash text-red-500"></i>
        </button>
      </div>
    </div>
  );
};

export default ShowTodo;
