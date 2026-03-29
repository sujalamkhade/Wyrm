import ReviewItem from "./ReviewItem";
import { useAuth } from "../context/useAuth";

export default function ReviewList({ reviews, onEdit, onDelete }) {
  const { user } = useAuth();

  if (!reviews.length) {
    return <p className="text-gray-500">No reviews yet.</p>;
  }

  return (
    <div className="flex flex-col gap-3">
      {reviews.map((review) => {
        const isMyReview = user && review.user_id === user.id;

        return (
          <ReviewItem
            key={review.id}
            review={review}
            isMyReview={isMyReview}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        );
      })}
    </div>
  );
}