import { useState } from 'react';

interface CatAvatarProps {
  src: string;
  alt: string;
  className?: string;
}

export function CatAvatar({ src, alt, className = 'w-7 h-7' }: CatAvatarProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <span
        role="img"
        aria-label={alt}
        className={`${className} rounded-full border border-outline-variant bg-surface-low text-on-surface inline-flex items-center justify-center shrink-0`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="w-[62%] h-[62%]"
        >
          <path
            d="M5 10L4 4L9 7.5C10.9 7 13.1 7 15 7.5L20 4L19 10C20.2 11.4 20.8 13.1 20.5 15C20 18.2 16.5 20 12 20C7.5 20 4 18.2 3.5 15C3.2 13.1 3.8 11.4 5 10Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="9.5" cy="13" r="1" fill="currentColor" />
          <circle cx="14.5" cy="13" r="1" fill="currentColor" />
          <path
            d="M11 15.5L12 16.5L13 15.5"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} rounded-full object-cover border border-outline-variant shrink-0 bg-surface-low`}
    />
  );
}
