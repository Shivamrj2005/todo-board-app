import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function BoardPage() {
  const { id } = useParams();
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTodos = async () => {
    const res = await axios.get(`http://localhost:5000/api/todos/${id}`);
    setTodos(res.data);
  };

  const addTodo = async () => {
    await axios.post("http://localhost:5000/api/todos", {
      title,
      boardId: id
    });
    setTitle("");
    fetchTodos();
  };

  const toggleComplete = async (todo) => {
    await axios.put(`http://localhost:5000/api/todos/${todo._id}`, {
      completed: !todo.completed
    });
    fetchTodos();
  };

  const deleteTodo = async (todoId) => {
    await axios.delete(`http://localhost:5000/api/todos/${todoId}`);
    fetchTodos();
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Todos</h2>

      <div className="flex gap-2 mb-4">
        <input
          value={title}
          className="border p-2 flex-1"
          placeholder="New Todo"
          onChange={(e) => setTitle(e.target.value)}
        />

        <button
          className="bg-green-600 text-white px-4 rounded"
          onClick={addTodo}
        >
          Add
        </button>
      </div>

      {todos.map((t) => (
        <div
          key={t._id}
          className="p-3 border mb-2 flex justify-between"
        >
          <span
            className={`cursor-pointer ${
              t.completed ? "line-through text-gray-500" : ""
            }`}
            onClick={() => toggleComplete(t)}
          >
            {t.title}
          </span>

          <button
            className="text-red-600"
            onClick={() => deleteTodo(t._id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
