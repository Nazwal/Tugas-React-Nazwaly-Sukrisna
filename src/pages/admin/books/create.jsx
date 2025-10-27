import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CreateBook } from "../../../_services/books";
import { GetGenres } from "../../../_services/genres";
import { GetAuthors } from "../../../_services/authors";

export default function BookCreate() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [cover, setCover] = useState("");
  const [genreId, setGenreId] = useState("");
  const [authorId, setAuthorId] = useState("");
  const [genres, setGenres] = useState([]);
  const [authors, setAuthors] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([GetGenres(), GetAuthors()])
      .then(([genresData, authorsData]) => {
        setGenres(genresData);
        setAuthors(authorsData);
      })
      .catch(console.error);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { title, price, stock, cover, genre_id: genreId, author_id: authorId };

    try {
      await CreateBook(payload);
      alert("Book created successfully!");
      navigate("/admin/books");
    } catch (error) {
      console.error(error);
      alert("Gagal menyimpan data");
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow-md mt-10">
      <h1 className="text-xl font-semibold mb-4">Create New Book</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border rounded p-2"
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full border rounded p-2"
          required
        />
        <input
          type="number"
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          className="w-full border rounded p-2"
          required
        />
        <input
          type="text"
          placeholder="Cover URL"
          value={cover}
          onChange={(e) => setCover(e.target.value)}
          className="w-full border rounded p-2"
        />

        <select
          value={genreId}
          onChange={(e) => setGenreId(e.target.value)}
          className="w-full border rounded p-2"
          required
        >
          <option value="">Select Genre</option>
          {genres.map((g) => (
            <option key={g.id} value={g.id}>{g.name}</option>
          ))}
        </select>

        <select
          value={authorId}
          onChange={(e) => setAuthorId(e.target.value)}
          className="w-full border rounded p-2"
          required
        >
          <option value="">Select Author</option>
          {authors.map((a) => (
            <option key={a.id} value={a.id}>{a.name}</option>
          ))}
        </select>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700"
        >
          Save
        </button>
      </form>
    </div>
  );
}
