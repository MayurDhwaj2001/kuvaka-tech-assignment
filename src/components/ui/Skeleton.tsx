import React from "react";

// A simple, reusable skeleton loader component with a pulsing animation
export default function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-md bg-gray-200 dark:bg-gray-700 ${className}`}
    />
  );
}
