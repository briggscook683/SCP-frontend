'use client';

import Image from 'next/image';

type BrandMarkProps = {
  size?: 'sm' | 'md';
  tone?: 'light' | 'dark';
  variant?: 'full' | 'icon';
};

export function BrandMark({
  size = 'md',
  tone = 'dark',
  variant = 'full'
}: BrandMarkProps) {
  const isFull = variant === 'full';

  const imageSrc = isFull
    ? tone === 'dark'
      ? '/assets/dark-bg-logo.png'
      : '/assets/white-bg-logo.png'
    : tone === 'dark'
      ? '/assets/dark-logo-only.png'
      : '/assets/white-logo-only.png';

  const imageAlt = 'Summit Commercial Partners logo';

  const wrapperClasses = isFull
    ? size === 'sm'
      ? 'relative h-[4.25rem] w-[285px] sm:h-[5rem] sm:w-[335px]'
      : 'relative h-20 w-[300px] sm:h-24 sm:w-[360px]'
    : size === 'sm'
      ? 'relative h-11 w-11'
      : 'relative h-14 w-14';

  return (
    <div className={wrapperClasses}>
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes={isFull ? '(max-width: 640px) 240px, 360px' : '56px'}
        className="object-contain object-left"
        priority
      />
    </div>
  );
}
