import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {useAuth} from "../context/useAuth";

export default function Login() {
  const navigate = useNavigate();
  const {login} = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");

    if (!form.email || !form.password) {
      setError("All fields are required");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: form.email,
          password: form.password
        })
      });

      let data;
      try {
        data = await res.json();
        console.log('Response Data:', data); // Debugging log
      } catch {
        data = null;
      }

      if (res.ok) {
        console.log(data);
        login(data.token , data.user);
        alert("Login successful");
        navigate("/home"); // or profile
      } else {
        setError(data?.error || "Login failed");
      }

    } catch (err) {
      console.error(err);
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">

      <form
        onSubmit={handleSubmit}
        className="flex flex-col w-[350px] bg-white rounded-lg shadow-lg p-6"
      >
        <h1 className="text-2xl font-semibold text-center">Login</h1>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="rounded-lg border-2 border-gray-300 p-2 w-full mt-6"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="rounded-lg border-2 border-gray-300 p-2 w-full mt-3"
        />

        {error && (
          <p className="text-red-500 text-sm mt-2 text-center">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="bg-green-500 font-semibold text-white py-2 px-4 rounded-xl mt-5 disabled:opacity-50"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-sm mt-2 text-center">
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-500">
            Signup
          </Link>
        </p>

      </form>

    </div>
  );
}