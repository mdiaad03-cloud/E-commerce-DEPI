import RatingStars from "../ui/RatingStars";

function ProductReviews({ reviews = [] }) {
  // L4 => View
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-2xl font-medium text-black">Reviews</h2>
      {reviews.length === 0 && <p className="text-sm text-gray-600">No reviews yet.</p>}
      <ul className="grid gap-4 md:grid-cols-3">
        {reviews.map((review) => (
          <li
            key={`${review.reviewerEmail}-${review.comment}`}
            className="flex flex-col gap-2 rounded-lg border border-gray-200 p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-bold text-gray-800">{review.reviewerName}</span>
              <RatingStars rating={review.rating} />
            </div>
            <p className="text-sm text-gray-600">{review.comment}</p>
            <time dateTime={review.date} className="text-xs text-gray-400">
              {new Date(review.date).toLocaleDateString("en-GB")}
            </time>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ProductReviews;
