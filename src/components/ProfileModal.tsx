import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { CatAvatar } from './CatAvatar';
import { PixelHorizonBar, PixelTuxIcon } from './PixelMotifs';

interface ProfileModalProps {
  open: boolean;
  onClose: () => void;
  onOpenCv?: () => void;
}

export function ProfileModal({ open, onClose, onOpenCv }: ProfileModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!open) return;
    setCopiedEmail(false);
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/40 backdrop-blur-[1px]"
    >
      <div className="w-full max-w-md overflow-hidden bg-surface text-on-surface border border-on-surface rounded flex flex-col">
        <PixelHorizonBar />
        <div className="p-8 flex flex-col gap-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <CatAvatar
                src={PROFILE.avatarUrl}
                alt="Kunal Sharma profile picture"
                className="w-16 h-16 border-on-surface"
              />
              <div className="flex flex-col gap-1">
                <h2
                  id="profile-modal-title"
                  className="font-headline text-[18px] leading-[24px] tracking-[-0.2px] font-semibold text-on-surface"
                >
                  {PROFILE.name}
                </h2>
                <p className="font-label text-xs text-on-surface-variant">
                  {PROFILE.handle} · {PROFILE.pronouns} · {PROFILE.age} · {PROFILE.kaggleRole}
                </p>
                <p className="font-label text-[11px] text-on-surface-variant inline-flex items-center gap-1.5">
                  <span>{PROFILE.affiliation}</span>
                  <PixelTuxIcon className="shrink-0" />
                </p>
              </div>
            </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close profile modal"
            className="font-label text-xs text-on-surface-variant hover:text-on-surface underline underline-offset-4 decoration-outline cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-surface"
          >
            Close ×
          </button>
        </div>

        <p className="font-body text-base leading-[26px] text-on-surface text-pretty pt-4 border-t border-outline-variant">
          {PROFILE.modalBio}
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-outline-variant font-label text-xs">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-100 ease-out"
          >
            {copiedEmail ? 'Email copied ✓' : PROFILE.email}
          </button>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface transition-colors duration-100 ease-out"
          >
            GitHub ↗
          </a>
          <a
            href={PROFILE.kaggleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface transition-colors duration-100 ease-out"
          >
            Kaggle ↗
          </a>
          <a
            href={PROFILE.huggingfaceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface transition-colors duration-100 ease-out"
          >
            Hugging Face ↗
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface transition-colors duration-100 ease-out"
          >
            LinkedIn ↗
          </a>
          <a
            href={PROFILE.orcidUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface transition-colors duration-100 ease-out"
          >
            ORCID ↗
          </a>
          {onOpenCv && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenCv();
              }}
              className="text-on-surface underline underline-offset-4 decoration-outline hover:decoration-on-surface cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-100 ease-out"
            >
              Print CV
            </button>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}
