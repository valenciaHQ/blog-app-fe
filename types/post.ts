/** @format */

export interface Post {
  id: string;
  title: string;
  image_url: string;
  image_path: string;
  created_at?: string;
  updated_at?: string;
}

export interface EnhancedPost extends Post {
  tag: string;
  tagColor: string;
  readTime: string;
  author: string;
  authorAvatar: string;
}

export interface PaginatedPostsDto {
  data: Post[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}
