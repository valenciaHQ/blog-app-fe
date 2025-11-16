/** @format */

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#8b6bb7] to-[#a78bca] py-8 px-6 mt-auto">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2 text-xl font-semibold">
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M14 0L15.5 5.5L21 7L15.5 8.5L14 14L12.5 8.5L7 7L12.5 5.5L14 0Z"
              fill="#d4ff00"
            />
            <path
              d="M14 14L15.5 19.5L21 21L15.5 22.5L14 28L12.5 22.5L7 21L12.5 19.5L14 14Z"
              fill="#d4ff00"
            />
            <path
              d="M0 14L1.5 19.5L7 21L1.5 22.5L0 28L-1.5 22.5L-7 21L-1.5 19.5L0 14Z"
              fill="#d4ff00"
            />
            <path
              d="M28 14L26.5 19.5L21 21L26.5 22.5L28 28L29.5 22.5L35 21L29.5 19.5L28 14Z"
              fill="#d4ff00"
            />
          </svg>
          <span className="text-white">lite-tech</span>
        </div>

        <p className="text-sm text-white/90">
          © Copyright Lite-Tech. All Rights Reserved
        </p>

        <div className="flex gap-4">
          <a
            href="#"
            className="text-white hover:text-[#d4ff00] transition-colors"
            aria-label="LinkedIn"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
          </a>
          <a
            href="#"
            className="text-white hover:text-[#d4ff00] transition-colors"
            aria-label="Facebook"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04Z" />
            </svg>
          </a>
          <a
            href="#"
            className="text-white hover:text-[#d4ff00] transition-colors"
            aria-label="X"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
