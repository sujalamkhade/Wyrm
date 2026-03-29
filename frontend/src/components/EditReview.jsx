import StarRating from '../components/StarRating'
export default function EditReview({ review, onChange, onSave, onCancel }) {
  return (
    <div className="bg-gray-100 p-4 rounded-xl mt-4">

      <StarRating
      value={review.rating}
      onChange={(value)=> onChange({...review, rating:value})}
      />

      {/* <input
        type="number"
        value={review.rating}
        onChange={(e) =>
          onChange({ ...review, rating: e.target.value })
        }
        className="border p-2 rounded w-full"
      /> */}

      <textarea
        value={review.note}
        onChange={(e) =>
          onChange({ ...review, note: e.target.value })
        }
        className="border p-2 rounded w-full mt-2"
      />

      <div className="flex gap-2 mt-3">
        <button onClick={onSave} className="bg-green-500 text-white px-3 py-1 rounded">
          Save
        </button>

        <button onClick={onCancel} className="text-gray-500">
          Cancel
        </button>
      </div>

    </div>
  );
}