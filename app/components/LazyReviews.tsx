"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Reviews = dynamic(() => import("./Reviews"), {
  loading: () => (
    <section className="reviews-loading" aria-label="Loading customer reviews">
      <span className="reviews-loading__line" />
      <span className="reviews-loading__line reviews-loading__line--short" />
    </section>
  ),
});

export default function LazyReviews() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="reviews-placeholder">
      {shouldLoad ? (
        <Reviews />
      ) : (
        <section
          className="reviews-loading"
          aria-label="Customer reviews will load when you scroll"
        >
          <span className="reviews-loading__line" />
          <span className="reviews-loading__line reviews-loading__line--short" />
        </section>
      )}
    </div>
  );
}
