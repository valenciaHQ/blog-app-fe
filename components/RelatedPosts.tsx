/** @format */

"use client";

import { useState, useEffect } from "react";
import BlogCard from "./BlogCard";
import CreatePostModal from "./CreatePostModal";
import { EnhancedPost } from "@/types/post";
import { getPosts } from "@/services/postService";

export default function RelatedPosts() {
  const [posts, setPosts] = useState<EnhancedPost[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const loadPosts = async () => {
    const result = await getPosts(1, 3);
    setPosts(result.data);
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handlePostCreated = () => {
    loadPosts();
  };

  return (
    <div className="mt-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-black">Related posts</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="text-black font-semibold hover:text-[#d4ff00] transition-colors flex items-center gap-2"
        >
          New post →
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <BlogCard key={post.id} post={post} variant="related" />
        ))}
      </div>

      <CreatePostModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onPostCreated={handlePostCreated}
      />
    </div>
  );
}
