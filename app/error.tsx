"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unexpected application error", error);
  }, [error]);

  return (
    <section className="notfound">
      <div>
        <p className="eyebrow eyebrow--center">A detour</p>
        <h1 style={{ marginTop: 10 }}>Something interrupted the journey.</h1>
        <p>
          We could not load this page. Please try again — if it keeps happening,
          our team is happy to help by phone or email.
        </p>
        <div
          className="tag-row"
          style={{ justifyContent: "center", marginTop: 8 }}
        >
          <button type="button" className="btn btn--gold" onClick={reset}>
            Try again
          </button>
          <Link href="/" className="btn">
            Return home
          </Link>
          <Link href="/contact" className="btn">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
