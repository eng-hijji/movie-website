"use client";

import { useRouter } from "next/navigation";

export default function BackToDiscover() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.back()}
      className="mb-3 inline-flex cursor-pointer items-center gap-3 text-sm text-[#aeb4ca] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
    >
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path d="M19 12H5m7 7-7-7 7-7" />
      </svg>
      <span>Back to Discover</span>
    </button>
  );
}
