/** @format */

import { EnhancedPost } from "@/types/post";
import Image from "next/image";
import Button from "./Button";
import BlogCard from "./BlogCard";

interface HeroProps {
  post: EnhancedPost | null;
}

export default function Hero({ post }: HeroProps) {
  if (!post) {
    return (
      <section className="my-8 relative bg-gradient-to-br from-[#6b4c9a] to-[#4a5f9d] rounded-lg p-12 min-h-[320px] flex items-center justify-center">
        <p className="text-white text-lg">No posts available</p>
      </section>
    );
  }

  return (
    <section className="my-8">
      <div className="mb-4">
        <span className="text-white text-sm font-medium">Today story</span>
      </div>

      <BlogCard post={post} variant="hero" />
    </section>
  );
}
