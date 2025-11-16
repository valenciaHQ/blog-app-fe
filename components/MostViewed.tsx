/** @format */

import { EnhancedPost } from "@/types/post";
import Image from "next/image";
import { useMemo } from "react";

interface MostViewedProps {
  posts: EnhancedPost[];
  isDetailPage?: boolean;
}

export default function MostViewed({
  posts,
  isDetailPage = false,
}: MostViewedProps) {
  const mostViewed = useMemo(() => posts.slice(0, 4), [posts]);

  return (
    <div className="rounded-lg p-6 border border-white/10">
      <h2
        className={`text-lg font-semibold mb-5 ${
          isDetailPage ? "text-black" : "text-white"
        }`}
      >
        Most viewed
      </h2>
      <div className="flex flex-col gap-4">
        {mostViewed.map((post) => (
          <div
            key={post.id}
            className="flex gap-3 cursor-pointer hover:translate-x-1 transition-transform"
          >
            <div className="relative w-20 h-20 min-w-[80px] rounded overflow-hidden">
              <Image
                src={post.image_url}
                alt={post.title}
                fill
                className="object-cover"
                sizes="80px"
              />
            </div>
            <h3 className="text-sm font-medium leading-snug text-litebox-gray line-clamp-3">
              {post.title}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}
