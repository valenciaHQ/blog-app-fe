/** @format */

import { EnhancedPost } from "@/types/post";
import Image from "next/image";
import Link from "next/link";
import Tag from "./Tag";

interface BlogCardProps {
  post: EnhancedPost;
  variant?: "hero" | "content" | "related";
}

export default function BlogCard({ post, variant = "content" }: BlogCardProps) {
  if (variant === "related") {
    return (
      <Link href={`/posts/${post.id}`} className="block group">
        <article
          data-testid="blog-card"
          className="rounded-lg overflow-hidden bg-white hover:shadow-lg transition-shadow"
        >
          <div className="relative w-full h-[200px] bg-gray-100">
            {post.image_url && (
              <Image
                src={post.image_url}
                alt={post.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                placeholder="blur"
                blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYGBgAAAABQABpfZFQAAAAABJRU5ErkJggg=="
                quality={85}
              />
            )}
            <div className="absolute bottom-4 left-4">
              <Tag
                label={post.tag}
                backgroundColor={post.tagColor}
                variant="content"
              />
            </div>
          </div>
          <div className="p-6 bg-white">
            <h3 className="text-lg font-semibold leading-snug mb-4 text-black line-clamp-2 min-h-[56px]">
              {post.title}
            </h3>
            <div className="flex justify-between items-center">
              <span className="font-semibold text-sm text-black group-hover:text-litebox-green transition-colors">
                Read →
              </span>
              <span className="text-xs text-black/60">⏱ {post.readTime}</span>
            </div>
          </div>
        </article>
      </Link>
    );
  }

  const bgColor = variant === "hero" ? "bg-black" : "bg-white";
  const titleClass =
    variant === "hero"
      ? "text-[41px] font-bold leading-[130%] mb-4 text-white min-h-[50px]"
      : "text-lg font-semibold leading-snug mb-4 text-black min-h-[50px]";
  const heightClass = variant === "hero" ? "h-[500px]" : "h-full";

  return (
    <Link href={`/posts/${post.id}`} className="block h-full">
      <article
        data-testid="blog-card"
        className={`rounded-lg overflow-hidden ${bgColor} h-full hover:opacity-90 transition-opacity`}
      >
        <div
          className={`relative bg-gradient-to-br p-5 ${heightClass} bg-gray-100`}
        >
          {post.image_url && (
            <Image
              src={post.image_url}
              alt={post.title}
              fill
              className="object-cover"
              sizes={
                variant === "hero"
                  ? "100vw"
                  : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              }
              priority={variant === "hero"}
              placeholder="blur"
              blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYGBgAAAABQABpfZFQAAAAABJRU5ErkJggg=="
              quality={variant === "hero" ? 90 : 85}
              loading={variant === "hero" ? "eager" : "lazy"}
            />
          )}
          <div className="absolute p-5 flex flex-col justify-end max-w-[500px] h-full">
            <div className={`${bgColor} w-fit pb-3 pt-1`}>
              <div className="pt-6 mx-6 ">
                <Tag
                  label={post.tag}
                  backgroundColor={post.tagColor}
                  variant={variant}
                />
              </div>
            </div>
            <div className={`flex flex-col p-6 ${bgColor} mb-6`}>
              <h3 className={titleClass}>{post.title}</h3>
              <div className="flex justify-between items-center">
                <span
                  className={`font-semibold text-sm hover:text-litebox-green transition-colors ${
                    variant === "hero" ? "text-white" : "text-black"
                  }`}
                >
                  Read →
                </span>
                <span
                  className={`text-xs ${
                    variant === "hero" ? "text-white/60" : "text-black/60"
                  }`}
                >
                  ⏱ {post.readTime}
                </span>
              </div>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
