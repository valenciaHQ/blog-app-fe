/** @format */

import axios, { AxiosProgressEvent } from "axios";
import { Post, PaginatedPostsDto, EnhancedPost } from "@/types/post";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";

const tags = [
  { name: "Tech companies", color: "#d4ff00" },
  { name: "Crypto", color: "#00d4ff" },
  { name: "Security", color: "#ff00d4" },
  { name: "Global", color: "#d4ff00" },
  { name: "AI & ML", color: "#00ffd4" },
  { name: "Diversity & Inclusion", color: "#d4ff00" },
  { name: "Privacy", color: "#ff6b00" },
  { name: "Leaks", color: "#d4ff00" },
];

const authors = [
  {
    name: "Luciana Fucci",
    avatar: "https://i.pravatar.cc/150?img=1",
  },
  {
    name: "Sarah Chen",
    avatar: "https://i.pravatar.cc/150?img=5",
  },
  {
    name: "Marcus Johnson",
    avatar: "https://i.pravatar.cc/150?img=12",
  },
  {
    name: "Elena Rodriguez",
    avatar: "https://i.pravatar.cc/150?img=9",
  },
  {
    name: "David Kim",
    avatar: "https://i.pravatar.cc/150?img=14",
  },
  {
    name: "Aisha Patel",
    avatar: "https://i.pravatar.cc/150?img=20",
  },
];

function calculateReadTime(title: string): string {
  // Random read time between 1 and 60 minutes
  const randomMinutes = Math.floor(Math.random() * 60) + 1;
  return `${randomMinutes} mins`;
}

function getRandomTag() {
  return tags[Math.floor(Math.random() * tags.length)];
}

function getRandomAuthor() {
  return authors[Math.floor(Math.random() * authors.length)];
}

export function enhancePost(post: Post): EnhancedPost {
  const tag = getRandomTag();
  const author = getRandomAuthor();

  return {
    ...post,
    tag: tag.name,
    tagColor: tag.color,
    readTime: calculateReadTime(post.title),
    author: author.name,
    authorAvatar: author.avatar,
  };
}

export async function getPosts(page: number = 0, limit: number = 10) {
  try {
    const response = await axios.get<PaginatedPostsDto>(`${API_URL}/posts`, {
      params: { page, limit },
      headers: {
        "Content-Type": "application/json",
      },
    });

    // Enhance posts with additional data
    const enhancedPosts = response.data.data.map(enhancePost);

    // Sort by created_at (newest first)
    enhancedPosts.sort((a, b) => {
      const dateA = new Date(a.created_at || 0).getTime();
      const dateB = new Date(b.created_at || 0).getTime();
      return dateB - dateA;
    });

    return {
      data: enhancedPosts,
      meta: response.data.meta,
    };
  } catch (error) {
    console.error("Error fetching posts:", error);
    // Return empty response on error
    return {
      data: [],
      meta: {
        total: 0,
        page: 0,
        limit: 10,
        totalPages: 0,
        hasNextPage: false,
        hasPreviousPage: false,
      },
    };
  }
}

export async function createPost(
  title: string,
  image: File,
  onUploadProgress?: (progressEvent: AxiosProgressEvent) => void
): Promise<Post> {
  const formData = new FormData();
  formData.append("title", title);
  formData.append("image", image);

  const response = await axios.post<Post>(`${API_URL}/posts`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
    onUploadProgress,
  });

  return response.data;
}
