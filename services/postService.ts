/** @format */

import axios, { AxiosProgressEvent } from "axios";
import { Post, PaginatedPostsDto } from "@/types/post";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";

export const postService = {
  async getPosts(
    page: number = 0,
    limit: number = 10
  ): Promise<PaginatedPostsDto> {
    const response = await axios.get<PaginatedPostsDto>(`${API_URL}/posts`, {
      params: { page, limit },
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  },

  async createPost(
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
  },
};
