/** @format */

import { EnhancedPost } from "@/types/post";
import Image from "next/image";
import Link from "next/link";
import BlogCard from "./BlogCard";

interface HeroProps {
  post: EnhancedPost | null;
  variant?: "home" | "detail";
}

export default function Hero({ post, variant = "home" }: HeroProps) {
  if (!post) {
    return (
      <section className="my-8 relative bg-gradient-to-br from-[#6b4c9a] to-[#4a5f9d] rounded-lg p-12 min-h-[320px] flex items-center justify-center">
        <p className="text-white text-lg">No posts available</p>
      </section>
    );
  }

  // Detail page hero variant
  if (variant === "detail") {
    return (
      <section className="relative w-full h-[500px] bg-gradient-to-br from-[#6b4c9a] to-[#4a5f9d]">
        <Image
          src={post.image_url}
          alt={post.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 max-w-screen-2xl mx-auto px-6 pb-12">
          <div className="max-w-[600px] bg-white p-8 rounded-lg">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src={post.authorAvatar}
                alt={post.author}
                width={40}
                height={40}
                className="rounded-full"
              />
              <span className="text-sm font-medium text-gray-700">
                By {post.author}
              </span>
            </div>
            <h1 className="text-3xl font-bold mb-4 text-black">{post.title}</h1>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>⏱ {post.readTime} read</span>
            </div>
          </div>
        </div>
        <Link
          href="/"
          className="absolute top-8 left-6 flex items-center gap-2 text-white hover:text-[#d4ff00] transition-colors"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          <span className="font-medium">Blog</span>
        </Link>
      </section>
    );
  }

  // Home page hero variant
  return (
    <section className="my-8">
      <div className="mb-4">
        <span className="text-white text-sm font-medium">Today story</span>
      </div>

      <BlogCard post={post} variant="hero" />
    </section>
  );
}
