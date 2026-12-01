"use client";

const reviews = [
  {
    title: "Thoughtful in all the right ways",
    body: "The little details make this feel like gear made by people who actually get outside.",
    author: "Jamie R. · Verified buyer",
  },
  {
    title: "Ready for the next trip",
    body: "Well made, easy to use, and already earned a permanent spot in my weekend kit.",
    author: "Morgan L. · Verified buyer",
  },
  {
    title: "A new favorite",
    body: "Simple, sturdy, and exactly what I wanted. It came along on our first trip the same week.",
    author: "Taylor S. · Verified buyer",
  },
];

export default function Reviews() {
  return (
    <section className="reviews" aria-labelledby="reviews-title">
      <p className="eyebrow">Good things from the field</p>
      <h2 id="reviews-title">Notes from fellow explorers.</h2>
      <p className="reviews__summary">Rated 4.9 out of 5 by our community</p>
      <div className="reviews__list">
        {reviews.map((review) => (
          <article className="review-card" key={review.title}>
            <span className="review-card__rating" aria-label="5 out of 5 stars">
              ★★★★★
            </span>
            <h3>{review.title}</h3>
            <p>{review.body}</p>
            <span className="review-card__author">{review.author}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
