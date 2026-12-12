import Image from 'next/image';
import Link from 'next/link';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  variant?: 'light' | 'dark';
}

const sizes = {
  sm: { width: 150, height: 49 },
  md: { width: 220, height: 72 },
  lg: { width: 280, height: 91 },
};

export default function Logo({
  size = 'md',
  className = '',
  variant = 'dark',
}: LogoProps) {
  const dimensions = sizes[size];

  return (
    <Link
      href="/"
      aria-label="SecurePal home"
      className={`inline-flex shrink-0 items-center ${className}`}
    >
      <Image
        src={
          variant === 'dark'
            ? '/logos/svg/securepal-logo-dark-bg.svg'
            : '/logos/svg/securepal-logo-light-bg.svg'
        }
        alt="SecurePal"
        width={dimensions.width}
        height={dimensions.height}
        priority={size === 'sm'}
        className="object-contain"
        style={{ width: dimensions.width, height: dimensions.height }}
        unoptimized
      />
    </Link>
  );
}
