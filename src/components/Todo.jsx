import React, { useContext } from "react";
import ShowTodo from "./ShowTodo";
import { TodoContext } from "../TodoContext/TodoContext";

const Todo = () => {
  const { todo, inputVal, setInputVal, handleAddTodo, handleClearTodos } =
    useContext(TodoContext);

  return (
    <div className="flex justify-center items-center h-screen w-full">
      <div className="max-w-7xl mx-auto px-4" onSubmit={handleAddTodo}>
        <div className="w-[500px] mx-auto rounded-2xl shadow-xl p-8 bg-orange-200">
          <h1 className="text-5xl font-semibold mb-5">Enter Todos</h1>
          <div>
            <form className="flex justify-center items-center gap-3 relative">
              <input
                type="text"
                placeholder="enter todo"
                className="outline-none rounded-full w-full p-4 text-lg"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
              />
              <button className="p-4 border-2 border-gray-700 rounded-full absolute right-0 bg-gray-700 text-white">
                Add Todo
              </button>
            </form>
          </div>
          <div className="todos m-5">
            <ul>
              {todo.map((item, index) => (
                <ShowTodo key={index} value={item} index={index} />
              ))}
            </ul>
            <div className="text-center">
              {todo.length > 0 && (
                <button onClick={handleClearTodos} className="mt-4">
                  Clear All
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Todo;
