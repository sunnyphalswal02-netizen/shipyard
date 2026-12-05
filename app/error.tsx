"use client";

import { useEffect } from "react";

type ErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

export default function Error({ error, retry }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="not-found">
      <p className="eyebrow">A bump in the trail</p>
      <h1>Something went wrong.</h1>
      <p>We hit an unexpected snag. Give it another try.</p>
      <button className="button button--dark" type="button" onClick={retry}>
        Try again <span aria-hidden="true">↻</span>
      </button>
    </main>
  );
}
