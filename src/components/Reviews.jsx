// import React from "react";

// const Reviews = () => {
//   return (
//     <div className="absolute left-[18.5vw] top-[40vw] w-[80%] text-white">
//       <div className="flex justify-between">
//         <h2 className="text-2xl font-medium">Reviews</h2>
//         <button className="px-3 py-1 cursor-pointer active:scale-95 rounded border w-fit border-zinc-500 bg-zinc-700/20">
//           Add Review
//         </button>
//       </div>

//       <div className="flex gap-4 mt-6 flex-wrap">
//         <div className="flex gap-2 px-3 py-2 border items-center text-zinc-300 border-zinc-600 rounded w-[40%]">
//             <img className="h-20 w-20 object-cover object-center rounded" src="/public/images/bg (3).jpg" alt="" />
//             <h2 className="">Lorem ipsum  Libero iusto debitis eveniet saepe, eius nesciunt necessitatibus. Dignissimos inventore necessitatibus alias.</h2>
//         </div>

//         <div className="flex gap-2 px-3 py-2 border items-center text-zinc-300 border-zinc-600 rounded w-[40%]">
//             <img className="h-20 w-20 object-cover object-center rounded" src="/public/images/bg (3).jpg" alt="" />
//             <h2 className="">Lorem ipsum  Libero iusto debitis eveniet saepe, eius nesciunt necessitatibus. Dignissimos inventore necessitatibus alias.</h2>
//         </div>

//         <div className="flex gap-2 px-3 py-2 border items-center text-zinc-300 border-zinc-600 rounded w-[40%]">
//             <img className="h-20 w-20 object-cover object-center rounded" src="/public/images/bg (3).jpg" alt="" />
//             <h2 className="">Lorem ipsum  Libero iusto debitis eveniet saepe, eius nesciunt necessitatibus. Dignissimos inventore necessitatibus alias.</h2>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Reviews;


import React, { useState } from "react";

const Reviews = () => {
  const [showForm, setShowForm] = useState(false);

  const [reviews, setReviews] = useState([
    {
      id: 1,
      username: "Komal",
      rating: 5,
      text: "Amazing movie! Loved the story and animation.",
      image: "/public/images/bg (3).jpg",
    },
  ]);

  const [formData, setFormData] = useState({
    username: "",
    text: "",
    rating: 0,
    image: "",
  });

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle rating click
  const handleRating = (value) => {
    setFormData({ ...formData, rating: value });
  };

  // Submit review
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.username ||
      !formData.text ||
      formData.rating === 0
    ) {
      return;
    }

    const newReview = {
      id: Date.now(),
      ...formData,
      image:
        formData.image ||
        "/public/images/bg (3).jpg",
    };

    setReviews([newReview, ...reviews]);

    setFormData({
      username: "",
      text: "",
      rating: 0,
      image: "",
    });

    setShowForm(false);
  };

  // Delete review
  const deleteReview = (id) => {
    setReviews(reviews.filter((r) => r.id !== id));
  };

  return (
    <div className="text-white">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-medium">Reviews</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-1 cursor-pointer active:scale-95 rounded border border-zinc-500 bg-zinc-700/20"
        >
          {showForm ? "Close" : "Add Review"}
        </button>
      </div>

      {/* Add Review Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mt-5 p-5 border border-zinc-600 rounded bg-zinc-900/40 space-y-4"
        >
          {/* Username */}
          <input
            type="text"
            name="username"
            placeholder="Your name"
            value={formData.username}
            onChange={handleChange}
            className="w-full p-2 rounded bg-zinc-800 border border-zinc-600 outline-none"
          />

          {/* Image URL */}
          <input
            type="text"
            name="image"
            placeholder="Image URL (optional)"
            value={formData.image}
            onChange={handleChange}
            className="w-full p-2 rounded bg-zinc-800 border border-zinc-600 outline-none"
          />

          {/* Rating */}
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <i
                key={star}
                onClick={() => handleRating(star)}
                className={`cursor-pointer text-2xl ${
                  star <= formData.rating
                    ? "ri-star-fill text-yellow-400"
                    : "ri-star-line text-zinc-500"
                }`}
              ></i>
            ))}
          </div>

          {/* Review Text */}
          <textarea
            name="text"
            placeholder="Write your review..."
            value={formData.text}
            onChange={handleChange}
            className="w-full h-24 p-3 rounded bg-zinc-800 border border-zinc-600 outline-none resize-none"
          ></textarea>

          <button
            type="submit"
            className="px-4 py-2 cursor-pointer active:scale-95 bg-purple-500 rounded hover:bg-purple-600"
          >
            Submit Review
          </button>
        </form>
      )}

      {/* Reviews List */}
      <div className="flex gap-4 mt-6 flex-wrap">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="relative flex gap-3 p-4 border border-zinc-600 rounded w-[45%] bg-zinc-900/40"
          >
            <img
              src={review.image}
              alt=""
              className="h-20 w-20 rounded object-cover"
            />

            <div className="flex-1">
              <div className="flex justify-between">
                <h3 className="font-medium">{review.username}</h3>
                <i
                  onClick={() => deleteReview(review.id)}
                  className="ri-delete-bin-6-line cursor-pointer text-red-400"
                ></i>
              </div>

              <div className="flex gap-1 mt-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <i
                    key={star}
                    className={`text-sm ${
                      star <= review.rating
                        ? "ri-star-fill text-yellow-400"
                        : "ri-star-line text-zinc-500"
                    }`}
                  ></i>
                ))}
              </div>

              <p className="text-sm text-zinc-300 mt-2">
                {review.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;
