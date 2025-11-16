/** @format */

import { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "black" | "green-outline";
type ButtonSize = "default" | "large";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

const variantStyles = {
  // Primary Variant
  primary: {
    default:
      "bg-litebox-green text-black border-2 border-litebox-green hover:bg-black hover:text-litebox-green focus:border-litebox-green focus:border-4 active:bg-[#4A1D96] active:text-litebox-green disabled:bg-transparent disabled:text-gray-400 disabled:border-gray-400",
    mobile:
      "bg-litebox-green text-black border-2 border-litebox-green hover:bg-litebox-green focus:border-white active:bg-litebox-green disabled:bg-transparent disabled:text-gray-400 disabled:border-gray-400",
  },
  // Secondary Variant
  secondary: {
    default:
      "bg-transparent text-black border-2 border-black hover:bg-litebox-green hover:text-black focus:border-white active:bg-litebox-green active:text-black disabled:bg-transparent disabled:text-gray-400 disabled:border-gray-400",
    mobile:
      "bg-transparent text-black border-2 border-black hover:bg-litebox-green focus:border-white active:bg-litebox-green disabled:bg-transparent disabled:text-gray-400 disabled:border-gray-400",
  },
  // Black Variant
  black: {
    default:
      "bg-black text-white border-2 border-black hover:bg-litebox-green hover:text-black focus:border-litebox-green active:bg-black active:text-white disabled:bg-transparent disabled:text-gray-400 disabled:border-gray-400",
    mobile:
      "bg-black text-white border-2 border-black hover:bg-litebox-green focus:border-litebox-green active:bg-black disabled:bg-transparent disabled:text-gray-400 disabled:border-gray-400",
  },
  // Green Outline Variant
  "green-outline": {
    default:
      "bg-litebox-green text-black border-2 border-black hover:bg-black hover:text-litebox-green focus:border-litebox-green focus:border-4 active:bg-black active:text-litebox-green disabled:bg-transparent disabled:text-gray-400 disabled:border-gray-400",
    mobile:
      "bg-litebox-green text-black border-2 border-black hover:bg-litebox-green focus:border-black active:bg-litebox-green disabled:bg-transparent disabled:text-gray-400 disabled:border-gray-400",
  },
};

const sizeStyles = {
  default: "px-6 py-2.5 text-sm",
  large: "px-8 py-3 text-base",
};

export default function Button({
  variant = "primary",
  size = "default",
  children,
  className = "",
  disabled = false,
  ...props
}: ButtonProps) {
  const baseStyles =
    "font-semibold rounded transition-all duration-200 disabled:cursor-not-allowed";
  const variantClass = variantStyles[variant].default;
  const sizeClass = sizeStyles[size];

  return (
    <button
      className={`${baseStyles} ${variantClass} ${sizeClass} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
