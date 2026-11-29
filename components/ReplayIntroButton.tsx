"use client";

import { usePathname, useRouter } from "next/navigation";

export default function ReplayIntroButton() {
  const pathname = usePathname();
  const router = useRouter();

  const replay = () => {
    if (pathname === "/") {
      window.dispatchEvent(new Event("at:replay-intro"));
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      router.push("/?intro=1");
    }
  };

  return (
    <button type="button" className="replay-btn" onClick={replay}>
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M21 12a9 9 0 1 1-3.2-6.9M21 3v6h-6"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      Replay the introduction
    </button>
  );
}
