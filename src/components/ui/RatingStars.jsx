import star from "../../assets/Star 2.svg";

function RatingStars({ rating = 0 }) {
  // L1 => Data
  const stars = [1, 2, 3, 4, 5];
  // L3 => Logic
  const filled = Math.round(rating);
  // L4 => View
  return (
    <div className="flex" role="img" aria-label={`Rated ${filled} out of 5`}>
      {stars.map((number) => (
        <img
          key={number}
          className={`size-3 ${number > filled ? "grayscale opacity-30" : ""}`}
          src={star}
          alt=""
        />
      ))}
    </div>
  );
}

export default RatingStars;
