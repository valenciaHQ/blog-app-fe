/** @format */

"use client";

import { BackendError } from "@/types/error";
import {
  AlertCircleIcon,
  WarningTriangleIcon,
  InfoCircleIcon,
  CloseIcon,
} from "@/components/icons/ErrorIcons";
import { getErrorMessage } from "@/utils/errorUtils";

interface ErrorBannerProps {
  error: BackendError | Error | string;
  onDismiss?: () => void;
  variant?: "error" | "warning" | "info";
  className?: string;
}

type BannerStyle = {
  bg: string;
  border: string;
  text: string;
  icon: string;
};

const VARIANT_STYLES: Record<ErrorBannerProps["variant"] & string, BannerStyle> = {
  error: {
    bg: "bg-red-50",
    border: "border-red-500",
    text: "text-red-700",
    icon: "text-red-500",
  },
  warning: {
    bg: "bg-yellow-50",
    border: "border-yellow-500",
    text: "text-yellow-700",
    icon: "text-yellow-500",
  },
  info: {
    bg: "bg-blue-50",
    border: "border-blue-500",
    text: "text-blue-700",
    icon: "text-blue-500",
  },
};

function BannerIcon({ variant, iconClass }: { variant: string; iconClass: string }) {
  switch (variant) {
    case "warning":
      return <WarningTriangleIcon className={iconClass} />;
    case "info":
      return <InfoCircleIcon className={iconClass} />;
    case "error":
    default:
      return <AlertCircleIcon className={iconClass} />;
  }
}

export default function ErrorBanner({
  error,
  onDismiss,
  variant = "error",
  className = "",
}: ErrorBannerProps) {
  const errorMessage = getErrorMessage(error);
  const style = VARIANT_STYLES[variant];
  const iconClass = `w-6 h-6 ${style.icon} mr-3 flex-shrink-0 mt-0.5`;

  return (
    <div
      className={`${style.bg} border-l-4 ${style.border} p-4 rounded-lg ${className}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start">
          <BannerIcon variant={variant} iconClass={iconClass} />
          <p className={`${style.text} font-medium`}>{errorMessage}</p>
        </div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className={`${style.text} hover:opacity-70 transition-opacity ml-4 flex-shrink-0`}
            aria-label="Dismiss"
          >
            <CloseIcon />
          </button>
        )}
      </div>
    </div>
  );
}
