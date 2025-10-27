import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CreateGenre } from "../../../_services/genres";

export default function GenreCreate() {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await CreateGenre({ name });
      alert("Genre created!");
      navigate("/admin/genres");
    } catch {
      alert("Gagal menyimpan genre");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-10 bg-white p-6 rounded-lg shadow-md">
      <h1 className="text-xl font-semibold mb-4">Create Genre</h1>
      <input
        type="text"
        placeholder="Genre Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full border rounded p-2 mb-3"
      />
      <button className="w-full bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700">
        Save
      </button>
    </form>
  );
}
