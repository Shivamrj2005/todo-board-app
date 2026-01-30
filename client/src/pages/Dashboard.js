import { useEffect, useState } from "react";
import axios from "axios";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [boards, setBoards] = useState([]);
  const [name, setName] = useState("");
  const nav = useNavigate();

  const fetchBoards = async () => {
    const res = await axios.get(
      `http://localhost:5000/api/boards/${auth.currentUser.uid}`
    );
    setBoards(res.data);
  };

  const createBoard = async () => {
    await axios.post("http://localhost:5000/api/boards", {
      name,
      userId: auth.currentUser.uid
    });
    setName("");
    fetchBoards();
  };

  const deleteBoard = async (id) => {
    await axios.delete(`http://localhost:5000/api/boards/${id}`);
    fetchBoards();
  };

  const logoutUser = async () => {
    await signOut(auth);
    nav("/");
  };

  useEffect(() => {
    fetchBoards();
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between mb-5">
        <h2 className="text-xl font-bold">Your Boards</h2>
        <button
          className="bg-red-600 text-white px-4 py-2 rounded"
          onClick={logoutUser}
        >
          Logout
        </button>
      </div>

      <div className="flex gap-2 mb-4">
        <input
          value={name}
          className="border p-2 flex-1"
          placeholder="New Board"
          onChange={(e) => setName(e.target.value)}
        />

        <button
          className="bg-blue-600 text-white px-4 rounded"
          onClick={createBoard}
        >
          Add
        </button>
      </div>

      {boards.map((b) => (
        <div
          key={b._id}
          className="p-3 border mb-2 flex justify-between"
        >
          <span
            className="cursor-pointer"
            onClick={() => nav(`/board/${b._id}`)}
          >
            {b.name}
          </span>

          <button
            className="text-red-600"
            onClick={() => deleteBoard(b._id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
