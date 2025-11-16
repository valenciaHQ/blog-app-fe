/** @format */

"use client";

import { useState, useMemo } from "react";
import Hero from "./Hero";
import TagList from "./TagList";
import MainContent from "./MainContent";
import Header from "./Header";
import { EnhancedPost } from "@/types/post";
import { INITIAL_OFFSET, INITIAL_LIMIT, LOAD_MORE_LIMIT } from "@/app/page";
import { getPosts } from "@/services/postService";

interface HomeClientProps {
  initialPosts: EnhancedPost[];
  initialHasNextPage: boolean;
  initialNextOffset: number | null;
}

export default function HomeClient({
  initialPosts,
  initialHasNextPage,
  initialNextOffset,
}: HomeClientProps) {
  const [posts, setPosts] = useState<EnhancedPost[]>(initialPosts);
  const [selectedTag, setSelectedTag] = useState<string>("All");
  const [hasNextPage, setHasNextPage] = useState(initialHasNextPage);
  const [nextOffset, setNextOffset] = useState<number | null>(initialNextOffset);
  const [isLoading, setIsLoading] = useState(false);

  const handlePostCreated = async () => {
    const result = await getPosts(INITIAL_OFFSET, INITIAL_LIMIT);
    setPosts(result.data);
    setHasNextPage(result.meta.hasNextPage);
    setNextOffset(result.meta.nextOffset);
  };

  const handleLoadMore = async () => {
    setIsLoading(true);
    try {
      if (nextOffset === null) return;
      const result = await getPosts(nextOffset, LOAD_MORE_LIMIT);
      setPosts((prevPosts) => [...prevPosts, ...result.data]);
      setHasNextPage(result.meta.hasNextPage);
      setNextOffset(result.meta.nextOffset);
    } catch (error) {
      console.error("Error loading more posts:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const latestPost = posts.length > 0 ? posts[0] : null;

  const restOfPosts = useMemo(() => {
    const remainingPosts = posts.slice(1);
    if (selectedTag === "All") {
      return remainingPosts;
    }
    return remainingPosts.filter((post) => post.tag === selectedTag);
  }, [posts, selectedTag]);

  return (
    <>
      <Header onPostCreated={handlePostCreated} />
      <Hero post={latestPost} />
      <TagList selectedTag={selectedTag} onTagSelect={setSelectedTag} />
      <MainContent
        posts={restOfPosts}
        hasNextPage={hasNextPage}
        isLoading={isLoading}
        onLoadMore={handleLoadMore}
      />
    </>
  );
}
