// src/features/recipe-detail/ui/PhotoGallery.tsx
import { GlassCard } from '@/shared/ui/glass-card';
import { RecipePhoto } from '@/entities/recipe';
import Image from 'next/image';

interface PhotoGalleryProps {
  photos: RecipePhoto[];
}

export function PhotoGallery({ photos }: PhotoGalleryProps) {
  if (!photos || photos.length === 0) return null;

  return (
    <GlassCard>
      <h2 className="text-2xl font-bold text-white mb-6">
        요리 사진 ({photos.length})
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {photos.map((photo) => (
          <div
            key={photo.id}
            className="relative aspect-square rounded-xl overflow-hidden bg-gray-900 group"
          >
            {photo.public_url && (
              <Image
                src={photo.public_url}
                alt={photo.caption || '요리 사진'}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
              />
            )}
            {photo.caption && (
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                <p className="text-white text-sm">{photo.caption}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
