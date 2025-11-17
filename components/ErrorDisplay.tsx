/** @format */

"use client";

import { BackendError } from "@/types/error";
import {
  SadFaceIcon,
  WarningTriangleIcon,
  AlertCircleIcon,
  RefreshIcon,
} from "@/components/icons/ErrorIcons";
import { getErrorMessage, getErrorStatusCode } from "@/utils/errorUtils";

interface ErrorDisplayProps {
  error: BackendError | Error | string;
  onRetry?: () => void;
  className?: string;
}

function getErrorTitle(statusCode?: number): string {
  switch (statusCode) {
    case 404:
      return "Content Not Found";
    case 401:
      return "Unauthorized";
    case 403:
      return "Access Denied";
    default:
      return statusCode && statusCode >= 500
        ? "Server Error"
        : "Oops! Something Went Wrong";
  }
}

function ErrorIcon({ statusCode }: { statusCode?: number }) {
  const iconClass = "w-16 h-16 text-litebox-purple";

  if (statusCode === 404) {
    return <SadFaceIcon className={iconClass} />;
  }

  if (statusCode && statusCode >= 500) {
    return <WarningTriangleIcon className={iconClass} />;
  }

  return <AlertCircleIcon className={iconClass} />;
}

export default function ErrorDisplay({
  error,
  onRetry,
  className = "",
}: ErrorDisplayProps) {
  const errorMessage = getErrorMessage(error);
  const statusCode = getErrorStatusCode(error);

  return (
    <div
      className={`flex flex-col items-center justify-center p-8 ${className}`}
    >
      <div className="bg-white rounded-2xl shadow-lg p-12 max-w-md w-full text-center border-t-4 border-litebox-green">
        <div className="flex justify-center mb-6">
          <ErrorIcon statusCode={statusCode} />
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          {getErrorTitle(statusCode)}
        </h2>

        <p className="text-gray-600 mb-6 leading-relaxed">{errorMessage}</p>

        {statusCode && (
          <div className="inline-block bg-gradient-purple text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
            Error Code: {statusCode}
          </div>
        )}

        {onRetry && (
          <button
            onClick={onRetry}
            className="w-full bg-gradient-hero text-white font-bold py-3 px-6 rounded-lg hover:opacity-90 transition-opacity duration-200 flex items-center justify-center gap-2"
          >
            <RefreshIcon />
            Try Again
          </button>
        )}

        <p className="text-sm text-litebox-gray mt-6">
          If this problem persists, please contact support.
        </p>
      </div>
    </div>
  );
}
