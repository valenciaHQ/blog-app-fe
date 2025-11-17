/** @format */

"use client";

import { useState, useMemo } from "react";
import Hero from "./Hero";
import TagList from "./TagList";
import MainContent from "./MainContent";
import Header from "./Header";
import ErrorDisplay from "./ErrorDisplay";
import ErrorBanner from "./ErrorBanner";
import { EnhancedPost } from "@/types/post";
import { BackendError } from "@/types/error";
import { normalizeError } from "@/utils/errorUtils";
import {
  INITIAL_OFFSET,
  INITIAL_LIMIT,
  LOAD_MORE_LIMIT,
} from "@/constants/pagination";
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
  const [nextOffset, setNextOffset] = useState<number | null>(
    initialNextOffset
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<BackendError | null>(null);

  const handlePostCreated = async () => {
    try {
      setError(null);
      const result = await getPosts(INITIAL_OFFSET, INITIAL_LIMIT);
      setPosts(result.data);
      setHasNextPage(result.meta.hasNextPage);
      setNextOffset(result.meta.nextOffset);
    } catch (err) {
      console.error("Error refreshing posts:", err);
      setError(normalizeError(err));
    }
  };

  const handleLoadMore = async () => {
    if (nextOffset === null) return;

    setIsLoading(true);
    setError(null);

    try {
      const result = await getPosts(nextOffset, LOAD_MORE_LIMIT);
      setPosts((prevPosts) => [...prevPosts, ...result.data]);
      setHasNextPage(result.meta.hasNextPage);
      setNextOffset(result.meta.nextOffset);
    } catch (err) {
      console.error("Error loading more posts:", err);
      setError(normalizeError(err));
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetry = () => {
    setError(null);
    handlePostCreated();
  };

  const latestPost = posts[0] ?? null;

  const restOfPosts = useMemo(() => {
    const remainingPosts = posts.slice(1);
    return selectedTag === "All"
      ? remainingPosts
      : remainingPosts.filter((post) => post.tag === selectedTag);
  }, [posts, selectedTag]);

  if (error && posts.length === 0) {
    return (
      <>
        <Header onPostCreated={handlePostCreated} />
        <ErrorDisplay
          error={error}
          onRetry={handleRetry}
          className="min-h-[60vh]"
        />
      </>
    );
  }

  return (
    <>
      <Header onPostCreated={handlePostCreated} />
      <Hero post={latestPost} />
      <TagList selectedTag={selectedTag} onTagSelect={setSelectedTag} />
      {error && (
        <div className="max-w-screen-2xl w-full mx-auto px-6 py-4">
          <ErrorBanner error={error} onDismiss={() => setError(null)} />
        </div>
      )}
      <MainContent
        posts={restOfPosts}
        hasNextPage={hasNextPage}
        isLoading={isLoading}
        onLoadMore={handleLoadMore}
      />
    </>
  );
}
