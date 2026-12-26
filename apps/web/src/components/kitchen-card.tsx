import Link from 'next/link';
import { formatPaise } from '@tiffin/core';
import { photoUrl, ratingLabel, type DirectoryKitchen } from '@/lib/public';

/** One kitchen in a public list (directory, city and area pages): photo, name, price, area, rating. */
export function KitchenCard({ k }: { k: DirectoryKitchen }) {
  return (
    <Link href={`/k/${k.slug}`} className="block overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink-100 hover:ring-brand-300">
      {k.photo ? (
        // eslint-disable-next-line @next/next/no-img-element -- public bucket images
        <img src={photoUrl(k.photo)} alt="" loading="lazy" className="h-36 w-full object-cover" />
      ) : (
        <div className="flex h-36 items-center justify-center bg-brand-50 text-5xl" aria-hidden>🍱</div>
      )}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-semibold text-ink-900">{k.name}</h2>
          {k.from_price_paise != null && <span className="shrink-0 text-sm text-ink-700">from {formatPaise(k.from_price_paise)}</span>}
        </div>
        <p className="text-sm text-ink-500">
          {[k.area, k.distance_km != null ? `${k.distance_km} km` : null, ratingLabel(k.rating, k.reviews)].filter(Boolean).join(' · ')}
        </p>
        {k.cuisine_tags?.length > 0 && <p className="mt-1 truncate text-xs text-ink-500">{k.cuisine_tags.join(' · ')}</p>}
      </div>
    </Link>
  );
}
