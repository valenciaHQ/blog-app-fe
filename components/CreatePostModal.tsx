/** @format */

"use client";

import { useState, useRef, ChangeEvent, FormEvent } from "react";
import { postService } from "@/services/postService";
import Loader from "./Loader";
import Button from "./Button";

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPostCreated?: () => void;
}

type UploadState = "idle" | "loading" | "error" | "success";

export default function CreatePostModal({
  isOpen,
  onClose,
  onPostCreated,
}: CreatePostModalProps) {
  const [title, setTitle] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [uploadState, setUploadState] = useState<UploadState>("idle");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setUploadState("idle");
      setErrorMessage("");
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      setErrorMessage("Title is required");
      setUploadState("error");
      return;
    }

    if (!image) {
      setErrorMessage("Failed to upload your file");
      setUploadState("error");
      return;
    }

    setUploadState("loading");
    setUploadProgress(0);

    try {
      // Upload to backend with progress tracking
      await postService.createPost(title, image, (progressEvent) => {
        const percentCompleted = progressEvent.total
          ? Math.round((progressEvent.loaded * 100) / progressEvent.total)
          : 0;
        setUploadProgress(percentCompleted);
      });

      setUploadProgress(100);
      setUploadState("success");

      // Notify parent component to refresh posts
      onPostCreated?.();

      // Wait a bit to show success message before closing
      setTimeout(() => {
        handleClose();
      }, 2000);
    } catch (error) {
      setUploadState("error");
      setErrorMessage("Failed to upload your file");
      setUploadProgress(0);
    }
  };

  const handleClose = () => {
    setTitle("");
    setImage(null);
    setUploadState("idle");
    setUploadProgress(0);
    setErrorMessage("");
    onClose();
  };

  const handleRetry = () => {
    setUploadState("idle");
    setErrorMessage("");
    setUploadProgress(0);
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-[#d4ff00] rounded-lg w-full max-w-md relative">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-black hover:opacity-70 transition-opacity"
          aria-label="Close"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="p-8">
          {uploadState === "success" ? (
            // Success state
            <div className="text-center py-8">
              <h2 className="text-2xl font-bold text-black mb-4">
                Your post was
                <br />
                successfully uploaded!
              </h2>
              <Button
                variant="black"
                size="large"
                onClick={handleClose}
              >
                Done
              </Button>
            </div>
          ) : (
            // Upload form
            <>
              <h2 className="text-2xl font-bold text-black mb-2 text-center">
                Upload your post
              </h2>
              <p className="text-black/70 text-sm text-center mb-6">
                Lorem ipsum dolor sit amet, consectetur adipiscing
                <br />
                elit. Suspendisse commodo libero.
              </p>

              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="How to learn AI"
                  className="w-full px-4 py-3 rounded border-2 border-black bg-white text-black placeholder-gray-500 mb-4 focus:outline-none focus:border-black"
                />

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  id="image-upload"
                />

                {!image && uploadState === "idle" && (
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full mb-4 border-dashed"
                  >
                    Click to upload image
                  </Button>
                )}

                {(image ||
                  uploadState === "loading" ||
                  uploadState === "error") && (
                  <div className="mb-4">
                    <Loader
                      state={
                        image && uploadState === "idle"
                          ? "success"
                          : uploadState
                      }
                      progress={uploadProgress}
                      message={
                        uploadState === "loading"
                          ? `Loading image ${uploadProgress}%`
                          : undefined
                      }
                      errorMessage={errorMessage}
                      onRetry={handleRetry}
                      onCancel={handleRetry}
                    />
                  </div>
                )}

                <Button
                  type="submit"
                  variant="black"
                  disabled={uploadState === "loading"}
                  className="w-full"
                >
                  Confirm
                </Button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
