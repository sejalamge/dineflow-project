import { useState } from "react";

export default function Review() {
  const [foodRating, setFoodRating] = useState(0);
  const [restaurantRating, setRestaurantRating] = useState(0);
  const [comment, setComment] = useState("");

  const handleSubmit = () => {
    const reviewData = {
      foodRating,
      restaurantRating,
      comment,
    };

    console.log("Review Submitted:", reviewData);

    alert("Thank you for your feedback!");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Rate Your Experience ⭐</h2>

      <div>
        <h4>Food Rating</h4>
        <input
          type="number"
          min="1"
          max="5"
          value={foodRating}
          onChange={(e) => setFoodRating(Number(e.target.value))}
        />
      </div>

      <div>
        <h4>Restaurant Rating</h4>
        <input
          type="number"
          min="1"
          max="5"
          value={restaurantRating}
          onChange={(e) => setRestaurantRating(Number(e.target.value))}
        />
      </div>

      <div>
        <h4>Comments</h4>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </div>

      <button onClick={handleSubmit}>Submit Review</button>
    </div>
  );
}