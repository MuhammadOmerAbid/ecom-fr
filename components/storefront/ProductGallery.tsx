'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { ProductImage } from '@/types';

interface ProductGalleryProps { images: ProductImage[] }

export default function ProductGallery({ images }: ProductGalleryProps) {
  const primaryIndex = images.findIndex((i) => i.isPrimary);
  const [selected, setSelected] = useState(primaryIndex >= 0 ? primaryIndex : 0);

  if (images.length === 0) {
    return <div style={{ background: '#1c1c18', aspectRatio: '1', borderRadius: 4 }} />;
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '72px 1fr', gap: 12, alignItems: 'start' }}>
      {/* Thumbs */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {images.map((img, i) => (
          <button
            key={img.id}
            onClick={() => setSelected(i)}
            style={{
              position: 'relative', width: 72, height: 72, border: 'none', cursor: 'pointer', padding: 0, overflow: 'hidden',
              outline: i === selected ? '2px solid #abcfb8' : '2px solid transparent', borderRadius: 2,
            }}
          >
            <Image src={img.url} alt={img.altText ?? ''} fill sizes="72px" style={{ objectFit: 'cover' }} />
          </button>
        ))}
      </div>

      {/* Main image */}
      <div style={{ position: 'relative', aspectRatio: '1', background: '#1c1c18', overflow: 'hidden', borderRadius: 4 }}>
        <Image
          src={images[selected].url}
          alt={images[selected].altText ?? ''}
          fill
          priority={selected === 0}
          sizes="(max-width: 1280px) 50vw, 600px"
          style={{ objectFit: 'cover', transition: 'opacity 0.3s ease' }}
        />
      </div>
    </div>
  );
}
