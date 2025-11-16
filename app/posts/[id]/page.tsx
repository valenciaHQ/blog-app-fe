/** @format */

import DetailPageComponent from "@/components/DetailPageComponent";
import { notFound } from "next/navigation";
import { getPosts, getPostById } from "@/services/postService";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const post = await getPostById(params.id);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  const description = `${post.title} - Written by ${post.author}. ${post.readTime} read.`;

  return {
    title: post.title,
    description,
    authors: [{ name: post.author }],
    openGraph: {
      title: post.title,
      description,
      images: [
        {
          url: post.image_url,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      type: "article",
      publishedTime: post.created_at,
      modifiedTime: post.updated_at,
      authors: [post.author],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      images: [post.image_url],
    },
    keywords: [post.tag, "blog", "article", post.author],
  };
}

export default async function PostDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const [post, postsResponse] = await Promise.all([
    getPostById(params.id),
    getPosts(0, 4),
  ]);

  if (!post) {
    notFound();
  }

  return (
    <DetailPageComponent post={post} mostViewedPosts={postsResponse.data} />
  );
}
