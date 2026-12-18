"use client";

import { useEffect, useState } from "react";
import { useShop } from "@/context/ShopContext";

function getStarValue(review) {
  return Math.min(5, Math.max(1, Math.round(Number(review.rating) || 1)));
}

export default function ProductReviews({ product }) {
  const { addReview, removeReview, getProductReviews } = useShop();
  const productKey = product?.id ?? "default";

  const [showForm, setShowForm] = useState(false);
  const [authorName, setAuthorName] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [formError, setFormError] = useState("");
  const [submitMessage, setSubmitMessage] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowForm(false);
      setRating(0);
      setHoveredRating(0);
      setFormError("");
      setSubmitMessage("");
    }, 0);

    return () => clearTimeout(timer);
  }, [productKey]);

  const userReviews = getProductReviews(productKey);
  const baseReviews = Array.isArray(product?.customerReviews)
    ? product.customerReviews
    : [];
  const allReviews = [...userReviews, ...baseReviews];

  // Calculate stats strictly from actual reviews
  const totalReviews = allReviews.length;
  const starCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  let ratingSum = 0;

  allReviews.forEach((review) => {
    const star = getStarValue(review);
    starCounts[star] += 1;
    ratingSum += star;
  });

  const averageValue = totalReviews > 0 ? ratingSum / totalReviews : 0;
  const averageRating = totalReviews > 0 ? averageValue.toFixed(1) : "0.0";
  const filledSummaryStars = totalReviews > 0 ? Math.round(averageValue) : 0;

  const ratingBreakdown = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: starCounts[stars],
    percent:
      totalReviews > 0
        ? Math.round((starCounts[stars] / totalReviews) * 100)
        : 0,
  }));

  const displayRating = hoveredRating || rating;

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanedName = authorName.trim();
    const cleanedTitle = title.trim();
    const cleanedBody = body.trim();

    if (rating < 1 || rating > 5) {
      setFormError("Please select a star rating from 1 to 5.");
      return;
    }

    if (!cleanedName || !cleanedTitle || !cleanedBody) {
      setFormError("Please fill in your name, review title, and feedback.");
      return;
    }

    const defaultColor = product?.colors?.[0]?.name || "";
    const defaultSize = product?.sizes?.[0]?.name || "";
    const variantMeta = [defaultColor, defaultSize].filter(Boolean).join(", ");

    addReview(productKey, {
      rating,
      timeAgo: "Just now",
      title: `“${cleanedTitle.replace(/^["“]|["”]$/g, "")}”`,
      body: cleanedBody,
      photos: [],
      initial: cleanedName.charAt(0).toUpperCase(),
      author: cleanedName,
      meta: variantMeta
        ? `Customer review · ${variantMeta}`
        : "Customer review",
    });

    setAuthorName("");
    setTitle("");
    setBody("");
    setRating(0);
    setHoveredRating(0);
    setFormError("");
    setShowForm(false);
    setSubmitMessage("Thanks! Your review has been added.");
  };

  const handleRemoveReview = (id) => {
    removeReview(productKey, id);
  };

  return (
    <section id="reviews" className="w-full py-12 sm:py-16">
      <div className="max-w-340 mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <h2 className="font-serif font-normal text-[40px] sm:text-[52px] leading-none tracking-tight text-[#111111]">
            What customers <span className="italic font-normal">say</span>
          </h2>

          <button
            type="button"
            onClick={() => {
              setShowForm((prev) => !prev);
              setSubmitMessage("");
              setFormError("");
            }}
            className="self-start sm:self-auto bg-white/80 hover:bg-white border border-black/10 text-[#111111] text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition cursor-pointer"
          >
            {showForm ? "Close form" : "Write a review"}
          </button>
        </div>

        {/* Success Message */}
        {submitMessage && (
          <div className="mb-6 bg-[#C8F542]/40 border border-[#111111]/10 text-[#111111] rounded-2xl px-4 py-3 text-xs sm:text-sm font-medium flex items-center justify-between gap-3">
            <span>&#10003; {submitMessage}</span>
            <button
              type="button"
              onClick={() => setSubmitMessage("")}
              aria-label="Dismiss message"
              className="text-[#111111]/70 hover:text-[#111111] cursor-pointer"
            >
              &times;
            </button>
          </div>
        )}

        {/* Quick Review Form */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-6 border border-black/5 mb-6 space-y-4"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs sm:text-sm font-medium text-[#111111]">
                Your rating:
              </span>
              <div
                className="flex items-center gap-1"
                onMouseLeave={() => setHoveredRating(0)}
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    aria-label={`Rate ${star} out of 5`}
                    aria-pressed={star <= rating}
                    onMouseEnter={() => setHoveredRating(star)}
                    onClick={() => {
                      setRating(star);
                      if (formError) setFormError("");
                    }}
                    className={`text-xl leading-none transition cursor-pointer ${
                      star <= displayRating ? "text-[#111111]" : "text-[#D6D1C7]"
                    }`}
                  >
                    &#9733;
                  </button>
                ))}
              </div>
              <span className="text-xs text-[#767676]">
                {rating > 0 ? `${rating} / 5` : "Select a rating"}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Your name"
                aria-label="Your name"
                className="w-full bg-[#FAF9F6] border border-black/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm outline-none focus:border-[#111111]"
              />
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Review title"
                aria-label="Review title"
                className="w-full bg-[#FAF9F6] border border-black/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm outline-none focus:border-[#111111]"
              />
            </div>

            <textarea
              rows={3}
              required
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Share your thoughts on this product..."
              aria-label="Review feedback"
              className="w-full bg-[#FAF9F6] border border-black/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm outline-none focus:border-[#111111]"
            />

            {formError && (
              <p className="text-xs text-[#E25555]">{formError}</p>
            )}

            <button
              type="submit"
              className="bg-[#111111] text-white text-xs sm:text-sm font-medium px-6 py-2.5 rounded-full hover:bg-black/85 transition cursor-pointer"
            >
              Submit review
            </button>
          </form>
        )}

        {/* Reviews Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Card: Rating Summary */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-8 border border-black/5">
            <div className="font-serif font-normal text-[64px] sm:text-[72px] leading-none text-[#111111] mb-3">
              {averageRating}
            </div>

            {/* Summary Stars */}
            <div className="flex items-center gap-1 text-sm mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={
                    star <= filledSummaryStars
                      ? "text-[#111111]"
                      : "text-[#D6D1C7]"
                  }
                >
                  &#9733;
                </span>
              ))}
            </div>

            <p className="text-xs text-[#767676] mb-6">
              {totalReviews === 0
                ? "No reviews yet"
                : `Based on ${totalReviews} ${
                    totalReviews === 1 ? "review" : "reviews"
                  }`}
            </p>

            {/* Rating Breakdown Bars */}
            <div className="space-y-2.5">
              {ratingBreakdown.map((item) => (
                <div
                  key={item.stars}
                  className="flex items-center gap-3 text-xs"
                >
                  <span className="w-7 text-[#111111] font-medium shrink-0">
                    {item.stars} &#9733;
                  </span>
                  <div className="flex-1 h-1.5 bg-[#EAE6DE] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#111111] rounded-full transition-all duration-300"
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                  <span className="w-18 whitespace-nowrap text-right text-[#767676] tabular-nums shrink-0">
                    {item.percent}%{" "}
                    <span className="text-[#9E9E9E]">({item.count})</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Empty State or Customer Review Cards */}
          {allReviews.length === 0 ? (
            <div className="lg:col-span-8 bg-white rounded-3xl p-8 sm:p-12 border border-black/5 text-center flex flex-col items-center justify-center min-h-65">
              <div className="flex items-center gap-1 text-lg text-[#D6D1C7] mb-3">
                <span>&#9733;</span>
                <span>&#9733;</span>
                <span>&#9733;</span>
                <span>&#9733;</span>
                <span>&#9733;</span>
              </div>
              <h3 className="font-serif font-normal text-2xl sm:text-3xl text-[#111111] mb-2">
                No reviews yet
              </h3>
              <p className="text-xs sm:text-sm text-[#767676] max-w-90 mb-5">
                Be the first customer to rate and review{" "}
                {product?.name || "this product"}.
              </p>
              {!showForm && (
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(true);
                    setSubmitMessage("");
                    setFormError("");
                  }}
                  className="bg-[#111111] text-white text-xs sm:text-sm font-medium px-6 py-2.5 rounded-full hover:bg-black/85 transition cursor-pointer"
                >
                  Write the first review
                </button>
              )}
            </div>
          ) : (
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
              {allReviews.map((review) => {
                const reviewStars = getStarValue(review);
                return (
                  <article
                    key={review.id}
                    className="bg-white rounded-3xl p-6 sm:p-7 border border-black/5 flex flex-col"
                  >
                    {/* Top Row: Stars & Date */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-0.5 text-xs">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span
                            key={star}
                            className={
                              star <= reviewStars
                                ? "text-[#111111]"
                                : "text-[#D6D1C7]"
                            }
                          >
                            &#9733;
                          </span>
                        ))}
                      </div>
                      <span className="text-[11px] text-[#767676]">
                        {review.timeAgo}
                      </span>
                    </div>

                    {/* Review Title */}
                    <h3 className="text-base sm:text-[17px] font-semibold text-[#111111] mb-2.5">
                      {review.title}
                    </h3>

                    {/* Review Body */}
                    <p className="text-xs sm:text-[13px] leading-relaxed text-[#555555] mb-5">
                      {review.body}
                    </p>

                    {/* Review Photos (if any) */}
                    {review.photos?.length > 0 && (
                      <div className="flex items-center gap-2.5 mb-5">
                        {review.photos.map((photo, idx) => (
                          <div
                            key={idx}
                            className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden bg-[#DFC8B0] shrink-0"
                          >
                            <img
                              src={photo}
                              alt={`Review photo ${idx + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Author Footer */}
                    <div className="flex items-center justify-between gap-3 pt-1">
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-full bg-[#E8DFD3] text-[#111111] text-xs font-semibold flex items-center justify-center shrink-0">
                          {review.initial}
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-[#111111]">
                            {review.author}
                          </p>
                          <p className="text-[11px] text-[#767676]">
                            {review.meta}
                          </p>
                        </div>
                      </div>

                      {review.isUserReview && (
                        <button
                          type="button"
                          onClick={() => handleRemoveReview(review.id)}
                          className="text-[11px] text-[#767676] hover:text-[#E25555] transition cursor-pointer"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}