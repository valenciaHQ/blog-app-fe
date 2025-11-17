/** @format */

interface TagProps {
  label: string;
  variant?: "hero" | "content";
}

export default function Tag({ label, variant = "content" }: TagProps) {
  const textClasses =
    variant === "hero"
      ? "font-semibold text-sm leading-[160%] text-black"
      : "font-normal text-base leading-[180%] text-black";

  return (
    <span
      className={`inline-block rounded-2xl px-3 py-1 capitalize w-fit font-space-grotesk bg-litebox-green`}
    >
      <p className={textClasses}>{label}</p>
    </span>
  );
}
