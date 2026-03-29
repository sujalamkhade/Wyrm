import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../context/useAuth";

import BookInfo from "../components/BookInfo";
import ReviewList from "../components/ReviewList";
import EditReview from "../components/EditReview";
import CreateReview from "../components/Createreview";

export default function Bookdetails() {
  const { id } = useParams();
  const { user } = useAuth();

  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [editingReview, setEditingReview] = useState(null);

  // fetch book
  useEffect(() => {
    fetch(`http://localhost:3000/books/${id}`)
      .then(res => res.json())
      .then(data => setBook(data));
  }, [id]);

  // fetch reviews
  useEffect(() => {
    fetch(`http://localhost:3000/reviews/book/${id}`)
      .then(res => res.json())
      .then(data => setReviews(data));
  }, [id]);

  // 🔥 find if current user already reviewed
  const userReview = reviews.find(
    (r) => r.user_id === user?.id
  );

  async function handleDelete(reviewId) {
    const token = localStorage.getItem("token");

    const res = await fetch(
      `http://localhost:3000/reviews/${reviewId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    if (res.ok) {
      setReviews(prev => prev.filter(r => r.id !== reviewId));
    }
  }

  async function handleUpdate() {
    const token = localStorage.getItem("token");

    const res = await fetch(
      `http://localhost:3000/reviews/${editingReview.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          rating: editingReview.rating,
          note: editingReview.note
        })
      }
    );

    const updated = await res.json();

    setReviews(prev =>
      prev.map(r => (r.id === updated.id ? updated : r))
    );

    setEditingReview(null);
  }

  if (!book) return <p>Loading...</p>;

  return (
    <div>

      <BookInfo book={book} />

      <div className="flex justify-center mt-10">
        <div className="w-[800px]">

          <h2 className="text-xl font-semibold mb-4">Reviews</h2>

          <ReviewList
            reviews={reviews}
            onEdit={setEditingReview}
            onDelete={handleDelete}
          />

          {/* {editingReview && (
            <EditReview
              review={editingReview}
              onChange={setEditingReview}
              onSave={handleUpdate}
              onCancel={() => setEditingReview(null)}
            />
          )} */}

          {/* 🔥 CONDITIONAL REVIEW FORM */}
         {user && (
  editingReview ? (
    <EditReview
      review={editingReview}
      onChange={setEditingReview}
      onSave={handleUpdate}
      onCancel={() => setEditingReview(null)}
    />
  ) : !userReview ? (
    <CreateReview
      bookId={id}
      onReviewAdded={(newReview) =>
        setReviews(prev => [newReview, ...prev])
      }
    />
  ) : null
)}

        </div>
      </div>

    </div>
  );
}