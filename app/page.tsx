/** @format */

import Footer from "@/components/Footer";
import HomeClient from "@/components/HomeClient";
import { getPosts } from "@/services/postService";

export const INITIAL_OFFSET = 0;
export const INITIAL_LIMIT = 10;
export const LOAD_MORE_LIMIT = 3;

export default async function Home() {
  const result = await getPosts(INITIAL_OFFSET, INITIAL_LIMIT);

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 max-w-screen-2xl w-full mx-auto px-6">
        <HomeClient
          initialPosts={result.data}
          initialHasNextPage={result.meta.hasNextPage}
          initialNextOffset={result.meta.nextOffset}
        />
      </main>
      <Footer />
    </div>
  );
}
