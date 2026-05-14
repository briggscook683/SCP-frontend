'use client';

import { useRouter } from 'next/navigation';

type RequestQuoteButtonProps = {
  divisionId?: string;
  className?: string;
  label?: string;
};

export function RequestQuoteButton({
  className,
  label = 'Request Funding'
}: RequestQuoteButtonProps) {
  const router = useRouter();

  return (
    <button
      type="button"
      className={className}
      onClick={() => router.push('/#contact')}
      aria-label={label}
    >
      {label}
    </button>
  );
}
