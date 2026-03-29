import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {useAuth} from '../context/useAuth'

export default function EditProfile() {
  const navigate = useNavigate();
  const {token}= useAuth()

  const [form, setForm] = useState({
    full_name:"",
    username: "",
    bio: "",
    favorite_book: "",
    favorite_author: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🔥 FETCH EXISTING DATA (prefill)
  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("http://localhost:3000/users/me", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => {
        setForm({
          full_name: data.full_name || "",
          username: data.username || "",
          bio: data.bio || "",
          favorite_book: data.favorite_book || "",
          favorite_author: data.favorite_author || ""
        });
        console.log(data)
      })
      .catch(err => console.error(err));
  }, []);

  // 🔥 HANDLE INPUT
  function handleChange(e) {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  }

  // 🔥 SUBMIT UPDATE
  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:3000/users/me", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Update failed");
      }

      // 🔥 IMPORTANT: redirect using NEW username
      navigate(`/profile`);

    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex justify-center mt-10">
      <form
        onSubmit={handleSubmit}
        className="w-200 bg-white p-6 rounded-xl shadow-md flex flex-col gap-4"
      >

        <h2 className="text-xl font-semibold">Edit Profile</h2>

        <input
          name="full_name"
          value={form.full_name}
          onChange={handleChange}
          placeholder="Full Name"
          className="border p-2 rounded"
        />

        <input
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="Username"
          className="border p-2 rounded"
        />

        <textarea
          name="bio"
          value={form.bio}
          onChange={handleChange}
          placeholder="Write your bio..."
          className="border p-2 rounded"
        />

        <input
          name="favorite_book"
          value={form.favorite_book}
          onChange={handleChange}
          placeholder="Favorite Book"
          className="border p-2 rounded"
        />

        <input
          name="favorite_author"
          value={form.favorite_author}
          onChange={handleChange}
          placeholder="Favorite Author"
          className="border p-2 rounded"
        />

        {error && (
          <p className="text-red-500 text-sm">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="bg-green-500 text-white py-2 rounded disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>

      </form>
    </div>
  );
}