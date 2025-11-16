/** @format */

"use client";

import { EnhancedPost } from "@/types/post";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RelatedPosts from "@/components/RelatedPosts";
import MostViewed from "@/components/MostViewed";
import Hero from "@/components/Hero";
import ShareSocial from "@/components/ShareSocial";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Image from "next/image";

const articleContent = `# Curabitur sit amet sapien at velit fringilla tincidunt porttitor eget lacus. Sed mauris libero,
malesuada et venenatis vitae, porta ac enim. Curabitur sit amet sapien at velit fringilla
tincidunt porttitor eget lacus. Sed mauris libero, malesuada et venenatis vitae, porta ac enim.
Aliquam erat volutpat. Cras tristique eleifend dolor, et ultricies nisl feugiat sed. Pellentesque
blandit orci eu velit vehicula commodo. Phasellus imperdiet finibus ex eget gravida. Maecenas
vitae molestie dolor. Nulla hendrerit ipsum leo, in tempor urna interdum ut. Sed molestie sodales
quam. Mauris sollicitudin metus at eros imperdiet, vitae pulvinar nunc condimentum. Pellentesque
rhoncus, lacus sit amet mollis placerat, nulla lectus maximus justo, quis gravida elit augue id.

![imagen blog](https://litetech-assets.s3.us-east-2.amazonaws.com/Image.png)

# Pellentesque venenatis arcu lectu Maecenas iaculis et dolor ac laoreet. Curabitur placerat porta
dolor. Quisque consectetur vitae odio ac posuere. Nullam tristique tellus purus, quis aliquet
purus sodales sed. Sed hendrerit gravida augue luctus suscipit. Maecenas id faucibus magna. Sed
placerat orci ac orci blandit, at porta ante ornare. Praesent tristique sollicitudin fringilla.
Morbi at laoreet enim, sed viverra ligula. Sed laoreet, elit vel faucibus semper, urna ante
euismod sem, accumsan volutpat augue ante ut elit. Phasellus rutrum, nulla vitae euismod blandit,
elit nisi placerat neque, vitae facilisis massa sapien a mi. Fusce sit amet blandit lectus.

![imagen blog](https://litetech-assets.s3.us-east-2.amazonaws.com/Image2.png)

> Commodo eget mi. In orci nunc, laoreet eleifend sem vel, suscipitlon lorem ipsum
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce vel sem in nunc porttitor dapibus a sollicitudin nunc. Sed lacinia nisl a magna congue, maximus tristique tellus finibus.

# Nullam tristique tellus purus Maecenas iaculis et dolor ac laoreet. Curabitur placerat porta
dolor. Quisque consectetur vitae odio ac posuere. Nullam tristique tellus purus, quis aliquet
purus sodales sed. Sed hendrerit gravida augue luctus suscipit. Maecenas id faucibus magna. Sed
placerat orci ac orci blandit, at porta ante ornare. Praesent tristique sollicitudin fringilla.
Morbi at laoreet enim, sed viverra ligula. Sed laoreet, elit vel faucibus semper, urna ante
euismod sem, accumsan volutpat augue ante ut elit. Phasellus rutrum, nulla vitae euismod blandit,
elit nisi placerat neque, vitae facilisis massa sapien a mi. Fusce sit amet blandit lectus.`;

interface DetailPageComponentProps {
  post: EnhancedPost;
  mostViewedPosts: EnhancedPost[];
}

export default function DetailPageComponent({
  post,
  mostViewedPosts,
}: DetailPageComponentProps) {
  return (
    <div className="flex flex-col min-h-screen bg-[#f5f5f5]">
      <Header />

      <Hero post={post} variant="detail" />

      <main className="flex-1 max-w-screen-2xl w-full mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <ShareSocial className="lg:col-span-1 hidden lg:block" />

          <div className="lg:col-span-7">
            <article className="bg-white rounded-lg p-8 prose prose-lg max-w-none">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  h1: ({ node, ...props }) => (
                    <h1
                      className="text-2xl font-bold mb-6 mt-8 text-gray-900"
                      {...props}
                    />
                  ),
                  img: ({ node, ...props }) => (
                    <div className="my-8 relative w-full h-[400px]">
                      <Image
                        src={props.src ?? ""}
                        alt={props.alt ?? "Blog image"}
                        fill
                        className="object-cover rounded-lg"
                        sizes="(max-width: 768px) 100vw, 800px"
                      />
                    </div>
                  ),
                  blockquote: ({ node, ...props }) => (
                    <blockquote
                      className="border-l-4 border-litebox-green pl-6 py-4 my-6 italic text-gray-700 bg-gray-50 rounded-r-lg"
                      {...props}
                    />
                  ),
                  p: ({ node, children, ...props }) => {
                    // Check if paragraph contains an image
                    const hasImage = node?.children?.some(
                      (child: any) => child.tagName === "img"
                    );

                    // If it contains an image, render as div to avoid nesting issues
                    if (hasImage) {
                      return <div {...props}>{children}</div>;
                    }

                    return (
                      <p
                        className="mb-4 text-gray-700 leading-relaxed text-base"
                        {...props}
                      >
                        {children}
                      </p>
                    );
                  },
                }}
              >
                {articleContent}
              </ReactMarkdown>
            </article>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-8">
              <MostViewed posts={mostViewedPosts} isDetailPage />
            </div>
          </aside>
        </div>

        <RelatedPosts />
      </main>
      <Footer />
    </div>
  );
}
