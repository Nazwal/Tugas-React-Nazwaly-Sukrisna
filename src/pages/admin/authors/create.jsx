import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CreateAuthor } from "../../../_services/authors";

export default function AuthorCreate() {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await CreateAuthor({ name });
      alert("Author created!");
      navigate("/admin/authors");
    } catch {
      alert("Gagal menyimpan author");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-10 bg-white p-6 rounded-lg shadow-md">
      <h1 className="text-xl font-semibold mb-4">Create Author</h1>
      <input
        type="text"
        placeholder="Author Name"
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
