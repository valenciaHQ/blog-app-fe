/** @format */

"use client";

interface LoaderProps {
  state: "idle" | "loading" | "success" | "error";
  progress?: number;
  message?: string;
  errorMessage?: string;
  onRetry?: () => void;
  onCancel?: () => void;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "minimal";
}

export default function Loader({
  state,
  progress = 0,
  message,
  errorMessage,
  onRetry,
  onCancel,
  size = "md",
  variant = "default",
}: LoaderProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  };

  // Spinner component for loading state
  if (state === "loading" && variant === "minimal") {
    return (
      <div className="flex items-center justify-center">
        <div
          className={`${sizeClasses[size]} border-4 border-gray-300 border-t-black rounded-full animate-spin`}
        />
      </div>
    );
  }

  // Progress bar for uploading/loading with progress
  if (state === "loading" && progress !== undefined) {
    return (
      <div className="w-full">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-black">
            {message || `Loading ${progress}%`}
          </span>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="text-sm text-black underline hover:no-underline"
            >
              Cancel
            </button>
          )}
        </div>
        <div className="w-full bg-gray-400 rounded-full h-2 overflow-hidden">
          <div
            className="bg-black h-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    );
  }

  // Error state
  if (state === "error") {
    return (
      <div className="w-full">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-red-700">
            {errorMessage || "An error occurred"}
          </span>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="text-sm text-red-700 underline hover:no-underline"
            >
              Retry
            </button>
          )}
        </div>
        <div className="w-full bg-red-300 rounded-full h-2" />
      </div>
    );
  }

  // Success state
  if (state === "success") {
    return (
      <div className="w-full">
        <div className="flex items-center mb-2">
          <span className="text-sm text-black">
            {message || "Upload successful"}
          </span>
          <svg
            className="w-4 h-4 ml-1 text-black"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <div className="w-full bg-black rounded-full h-2" />
      </div>
    );
  }

  // Idle state - return null
  return null;
}
