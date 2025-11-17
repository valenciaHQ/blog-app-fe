/** @format */

"use client";

import BlogCard from "./BlogCard";
import Button from "./Button";
import MostViewed from "./MostViewed";
import Newsletter from "./Newsletter";
import { EnhancedPost } from "@/types/post";
import { useMemo } from "react";

interface MainContentProps {
  posts: EnhancedPost[];
  hasNextPage: boolean;
  isLoading: boolean;
  onLoadMore: () => void;
}

export default function MainContent({
  posts,
  hasNextPage,
  isLoading,
  onLoadMore,
}: MainContentProps) {
  const groupedPosts = useMemo(() => {
    const groups: EnhancedPost[][] = [];
    for (let i = 0; i < posts.length; i += 3) {
      groups.push(posts.slice(i, i + 3));
    }
    return groups;
  }, [posts]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 my-8 mb-16">
      <div className="flex flex-col gap-6">
        {posts.length > 0 ? (
          <>
            {groupedPosts.map((group, groupIndex) => {
              const isEvenRow = groupIndex % 2 === 0;

              return (
                <div
                  key={groupIndex}
                  className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-2 gap-6 md:min-h-[800px]"
                >
                  {isEvenRow ? (
                    <>
                      <div className="md:row-span-2 h-full">
                        {group[0] && (
                          <BlogCard post={group[0]} variant="content" />
                        )}
                      </div>
                      <div className="h-full">
                        {group[1] && (
                          <BlogCard post={group[1]} variant="content" />
                        )}
                      </div>
                      <div className="h-full">
                        {group[2] && (
                          <BlogCard post={group[2]} variant="content" />
                        )}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="h-full">
                        {group[0] && (
                          <BlogCard post={group[0]} variant="content" />
                        )}
                      </div>
                      <div className="md:row-span-2 h-full">
                        {group[2] && (
                          <BlogCard post={group[2]} variant="content" />
                        )}
                      </div>
                      <div className="h-full">
                        {group[1] && (
                          <BlogCard post={group[1]} variant="content" />
                        )}
                      </div>
                    </>
                  )}
                  {groupIndex === 0 && (
                    <div className="my-6 w-full md:col-span-2">
                      <Newsletter />
                    </div>
                  )}
                </div>
              );
            })}
            {hasNextPage && (
              <div className="flex justify-center mt-6">
                <Button onClick={onLoadMore} disabled={isLoading}>
                  {isLoading ? "Loading..." : "Load More"}
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12 text-white/60">
            <p>No posts available yet.</p>
          </div>
        )}
      </div>
      <aside className="hidden lg:sticky lg:top-24 h-fit">
        <MostViewed posts={posts} />
      </aside>
    </div>
  );
}
