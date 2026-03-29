export default function ReviewItem({ review, isMyReview, onEdit, onDelete }) {
  return (
    <div
  className={`p-4 rounded-lg shadow-sm ${
    isMyReview
      ? "bg-yellow-50 border border-yellow-300"
      : "bg-white"
      }`}
>
      <div className="flex justify-between">
        <p className="font-semibold">{review.username}</p>
        <p className="text-yellow-600">⭐ {review.rating}</p>
      </div>

      <p className="mt-2 text-gray-700">{review.note}</p>

      {isMyReview && (
        <div className="flex justify-end gap-3 mt-3">
          <button
            onClick={() => onEdit(review)}
            className="text-blue-500 text-sm"
          >
            Edit
          </button>

          <button
            onClick={() => onDelete(review.id)}
            className="text-red-500 text-sm"
          >
            Delete
          </button>
        </div>
      )}

    </div>
  );
}