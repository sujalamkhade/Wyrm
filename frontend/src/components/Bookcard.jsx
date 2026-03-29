import {useNavigate} from "react-router-dom";
export default function BookCard({ book }) {

    const navigate=useNavigate();

  return (

    <div 
    onClick={()=> navigate(`/books/${book.id}`)}
    className="w-[800px] h-[200px] mt-4 border border-2 rounded-xl flex overflow-hidden shadow-sm bg-white">

      {/* LEFT SIDE */}
      <div className="flex-1 p-3 flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-semibold">
            {book.title}
          </h2>

          <p className="text-yellow-600 text-sm">
            ⭐ {book.avg_rating || "N/A"}
          </p>

          <p className="text-sm text-gray-500">
            {book.author_name}
          </p>

          {/* MULTI-LINE TRUNCATION */}
          <p className="text-md mt-2 text-gray-700 line-clamp-3">
            {book.summary}
          </p>
        </div>
      </div>

      {/* RIGHT SIDE (IMAGE) */}
      <div className="w-[20%] p-3 flex items-center justify-center">
        <img
          src={book.image_url || "https://via.placeholder.com/150"}
          alt={book.title}
          className="h-full w-full object-cover rounded-lg"
        />
      </div>

    </div>
  );
}