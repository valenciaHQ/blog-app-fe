/** @format */

"use client";

import ErrorDisplay from "@/components/ErrorDisplay";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { normalizeError } from "@/utils/errorUtils";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const normalizedError = normalizeError(error);

  return (
    <div className="flex flex-col min-h-screen bg-[#f5f5f5]">
      <Header />
      <main className="flex-1 max-w-screen-2xl w-full mx-auto px-6">
        <ErrorDisplay
          error={normalizedError}
          onRetry={reset}
          className="min-h-[60vh]"
        />
      </main>
      <Footer />
    </div>
  );
}
