/** @format */

"use client";

import { useState } from "react";
import CreatePostModal from "./CreatePostModal";
import Button from "./Button";
import Image from "next/image";
import Link from "next/link";

interface HeaderProps {
  onPostCreated?: () => void;
}

export default function Header({ onPostCreated }: HeaderProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <header className="bg-black border-b-2 border-litebox-cyan py-4 sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-6 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 cursor-pointer">
            <Image
              src="/img/Logo.svg"
              alt="lite-tech"
              width={179}
              height={28}
              priority
            />
          </Link>
          <Button className='text-base' variant="black" onClick={() => setIsModalOpen(true)}>
            New post →
          </Button>
        </div>
      </header>

      <CreatePostModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onPostCreated={onPostCreated}
      />
    </>
  );
}
