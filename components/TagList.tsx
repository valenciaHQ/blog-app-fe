/** @format */

import Button from "./Button";

const tags = [
  "All",
  "Diversity & Inclusion",
  "Tech companies",
  "Crypto",
  "Security",
  "Global",
  "Leaks",
  "AI & ML",
  "Privacy",
];

interface TagListProps {
  selectedTag: string;
  onTagSelect: (tag: string) => void;
}

export default function TagList({ selectedTag, onTagSelect }: TagListProps) {
  return (
    <section className="my-8">
      <h2 className="text-lg font-semibold mb-4 text-white">Topics</h2>
      <div className="flex flex-wrap gap-3">
        {tags.map((tag, index) => (
          <button
            key={index}
            onClick={() => onTagSelect(tag)}
            className={`px-6 py-2.5 rounded-full font-medium text-base transition-all duration-200 border-2 ${
              tag === selectedTag
                ? "bg-[#D8F34E] text-black border-[#D8F34E]"
                : "bg-transparent text-gray-400 border-gray-600 hover:bg-[#D8F34E] hover:text-black hover:border-[#D8F34E]"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>
    </section>
  );
}
