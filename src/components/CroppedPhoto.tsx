import React from 'react';

interface CroppedPhotoProps {
  src: string;
  alt: string;
  objectPosition?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

/**
 * Fills its parent frame with object-cover and a per-photo focal point
 * so faces stay visible across mobile, tablet, and desktop crops.
 */
export const CroppedPhoto: React.FC<CroppedPhotoProps> = ({
  src,
  alt,
  objectPosition = 'center 32%',
  className = '',
  loading = 'lazy',
}) => (
  <img
    src={src}
    alt={alt}
    loading={loading}
    decoding="async"
    referrerPolicy="no-referrer"
    className={`absolute inset-0 w-full h-full object-cover ${className}`}
    style={{ objectPosition }}
  />
);
