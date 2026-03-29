import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function Authordetails() {
  const { id } = useParams();

  const Navigate = useNavigate();

  const [author, setAuthor] = useState(null);
  const [books, setBooks] = useState([]); // ✅ array, not null
  const [loadingBooks, setLoadingBooks] = useState(true);

  // 🔥 Fetch AUTHOR
  useEffect(() => {
    fetch(`http://localhost:3000/authors/${id}`)
      .then(res => res.json())
      .then(data => setAuthor(data))
      .catch(err => console.error(err));
  }, [id]);

  // 🔥 Fetch BOOKS
  useEffect(() => {
    setLoadingBooks(true);

    fetch(`http://localhost:3000/authors/${id}/books`)
      .then(res => res.json())
      .then(data => {
        setBooks(data);
      })
      .catch(err => console.error(err))
      .finally(() => setLoadingBooks(false));

  }, [id]); // ✅ IMPORTANT

  // 🔄 Loading author
  if (!author) {
    return (
      <p className="text-center mt-10 text-gray-500 animate-pulse">
        Loading author...
      </p>
    );
  }

  return (
    <div className="flex flex-col items-center px-4">

      {/* 🔥 AUTHOR CARD */}
      <div className="w-full max-w-[900px] bg-white shadow-md rounded-xl p-6 flex gap-6 mt-10">

        {/* LEFT */}
        <div className="flex-1">
          <h1 className="text-3xl font-bold">
            {author.full_name}
          </h1>

          <p className="mt-4 text-gray-700 leading-relaxed">
            {author.bio || "No biography available."}
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-[220px] flex items-center justify-center">
          <img
            src={
              author.image_url ||
              "https://via.placeholder.com/200x250?text=Author"
            }
            alt={author.full_name}
            className="w-full h-[250px] object-cover rounded-lg shadow-sm"
            onError={(e) =>
              (e.target.src =
                "https://via.placeholder.com/200x250?text=Author")
            }
          />
        </div>
      </div>

      {/* 🔥 BOOKS SECTION */}
      <div className="w-full max-w-[900px] mt-10">

        <h2 className="text-2xl font-semibold mb-4">
          Books by {author.full_name}
        </h2>

        {/* 🔄 Loading books */}
        {loadingBooks ? (
          <p className="text-gray-500">Loading books...</p>
        ) : books.length === 0 ? (
          <p className="text-gray-500">No books found.</p>
        ) : (

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">

            {books.map((book) => (
              <div
                key={book.id}
                onClick={()=>Navigate(`/books/${book.id}`)}
                className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition cursor-pointer"
              >
                <img
                  src={book.image_url || "https://via.placeholder.com/200x275?text=Book"}
                  alt={book.title}
                  className="w-full h-[200px] object-cover"
                />

                <div className="p-2">
                  <p className="text-sm font-semibold truncate">
                    {book.title}
                  </p>

                  <p className="text-xs text-gray-500">
                    {book.published_year}
                  </p>
                </div>
              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}