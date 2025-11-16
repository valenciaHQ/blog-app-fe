/** @format */

"use client";

import Image from "next/image";

interface ShareSocialProps {
  className?: string;
}

export default function ShareSocial({ className = "" }: ShareSocialProps) {
  return (
    <aside className={className}>
      <div className="sticky top-8">
        <h3 className="text-sm font-bold mb-4 text-gray-900">Share on</h3>
        <div className="flex gap-4">
          <a
            href="#"
            className="text-gray-600 hover-litebox"
            aria-label="Share on LinkedIn"
          >
            <Image
              src="/img/linkednicon.svg"
              alt="LinkedIn"
              width={20}
              height={20}
            />
          </a>
          <a
            href="#"
            className="text-gray-600 hover-litebox"
            aria-label="Share on Facebook"
          >
            <Image
              src="/img/fbicon.svg"
              alt="Facebook"
              width={20}
              height={20}
            />
          </a>
          <a
            href="#"
            className="text-gray-600 hover-litebox"
            aria-label="Share on Twitter"
          >
            <Image src="/img/xicon.svg" alt="Twitter" width={20} height={20} />
          </a>
        </div>
      </div>
    </aside>
  );
}
