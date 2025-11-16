/** @format */

import Footer from "@/components/Footer";
import { getPosts } from "@/lib/posts";
import HomeClient from "@/components/HomeClient";

export const INITIAL_PAGE = 1;
export const INITIAL_LIMIT = 10;
export const LOAD_MORE_LIMIT = 3;

export default async function Home() {
  const result = await getPosts(INITIAL_PAGE, INITIAL_LIMIT);

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 max-w-screen-2xl w-full mx-auto px-6">
        <HomeClient
          initialPosts={result.data}
          initialHasNextPage={result.meta.hasNextPage}
          initialPage={INITIAL_PAGE}
        />
      </main>
      <Footer />
    </div>
  );
}
