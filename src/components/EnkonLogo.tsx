import { useState } from 'react';
import { ENKON_IMAGES } from '../data/enkonData';

interface EnkonLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function EnkonLogo({ variant = 'dark', className = '' }: EnkonLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <span
        className={`inline-flex items-center whitespace-nowrap shrink-0 ${
          variant === 'light'
            ? 'bg-white rounded-2xl px-5 py-4 shadow-sm'
            : ''
        } ${className}`}
      >
        <img
          src={ENKON_IMAGES.headerLogo}
          alt="Enkon Consultancy Services — Consultancy, Training, Certification"
          width={851}
          height={900}
          decoding="async"
          onError={() => setImgFailed(true)}
          className={`${
            variant === 'light' ? 'h-36 sm:h-44' : 'h-12 md:h-16 mix-blend-multiply'
          } w-auto max-w-none object-contain block`}
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      {!imgFailed ? (
        <span className="inline-flex items-center justify-center w-10 h-10 md:w-11 md:h-11 rounded-full overflow-hidden ring-1 ring-[#C58E2A]/45 bg-white shrink-0">
          <img
            src={ENKON_IMAGES.logo}
            alt="Enkon Consultancy Services emblem"
            width={44}
            height={44}
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover scale-[1.06]"
          />
        </span>
      ) : (
        <span
          aria-hidden="true"
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground font-display font-bold text-lg shrink-0"
        >
          E
        </span>
      )}
      <span
        className={`font-display text-xl md:text-2xl font-bold tracking-tight ${
          variant === 'dark' ? 'text-navy' : 'text-primary-foreground'
        }`}
      >
        ENKON
      </span>
    </span>
  );
}
