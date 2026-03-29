import { useNavigate } from "react-router-dom";

export default function BookInfo({ book }) {

    
  const navigate = useNavigate();
  if(!book) return <p>Loading...</p>
  return (
    <div className="flex justify-center mt-10">
      <div className="w-[800px] bg-white shadow-md rounded-xl p-6 flex gap-6">

        <div className="flex-1">
          <h1 className="text-2xl font-bold">{book.title}</h1>

          {book.author_id && (
            <p
              onClick={() => navigate(`/authors/${book.author_id}`)}
              className="text-gray-500 mt-1 cursor-pointer hover:underline"
            >
              {book.author_name}
            </p>
          )}

          <p className="mt-2 text-yellow-600">
            ⭐ {book.avg_rating || "N/A"}
          </p>

          <p className="mt-2 text-sm text-gray-400">
            Published: {book.published_year || "N/A"}
          </p>

          <p className="mt-4 text-gray-700">
            {book.summary}
          </p>
        </div>

        <div className="w-[250px]">
          <img
            src={book.image_url || "https://via.placeholder.com/200"}
            alt={book.title}
            className="rounded-lg w-full h-full object-cover"
          />
        </div>

      </div>
    </div>
  );
}