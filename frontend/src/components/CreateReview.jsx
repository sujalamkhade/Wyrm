import { useState } from "react";
import StarRating from "./StarRating";

export default function CreateReview({ bookId, onReviewAdded }) {

  const [reviewForm, setReviewForm] = useState({
    rating: 0,
    note: "",
    is_spoiler: false
  });

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");


  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setReviewForm(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError("");

    if (!reviewForm.rating) {
      setFormError("Rating is required");
      return;
    }

    try {
      setSubmitting(true);

      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:3000/reviews", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          book_id: bookId,
          rating: Number(reviewForm.rating),
          note: reviewForm.note,
          is_spoiler: reviewForm.is_spoiler
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit review");
      }

      // 🔥 update parent UI
      onReviewAdded(data);

      // reset form
      setReviewForm({
        rating: "",
        note: "",
        is_spoiler: false
      });

    } catch (err) {
      console.error(err);
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex justify-center mt-10">
      <div className="w-[800px] bg-white p-4 rounded-lg shadow-sm">

        <h2 className="text-lg font-semibold mb-3">
          Write a Review
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">

          {/* <input
            type="number"
            name="rating"
            placeholder="Rating (1–5)"
            min="1"
            max="5"
            value={reviewForm.rating}
            onChange={handleChange}
            className="border p-2 rounded"
          /> */}
          <StarRating value={reviewForm.rating} 
          onChange={(value)=> setReviewForm(prev => ({...prev, rating: value}))
          }/>

          <textarea
            name="note"
            placeholder="Write your thoughts..."
            value={reviewForm.note}
            onChange={handleChange}
            className="border p-2 rounded"
          />

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="is_spoiler"
              checked={reviewForm.is_spoiler}
              onChange={handleChange}
            />
            Contains spoilers
          </label>

          {formError && (
            <p className="text-red-500 text-sm">{formError}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="bg-green-500 text-white py-2 rounded disabled:opacity-50"
          >
            {submitting ? "Submitting..." : "Submit Review"}
          </button>

        </form>

      </div>
    </div>
  );
}

