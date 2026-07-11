/*
 * SkeletonCard — Loading placeholder for product cards
 * Uses CSS shimmer animation for a premium loading feel
 */

export default function SkeletonCard() {
  return (
    <div className="rounded-lg overflow-hidden">
      <div className="aspect-[4/5] skeleton rounded-lg" />
      <div className="p-3 space-y-2">
        <div className="h-3 skeleton rounded w-1/3" />
        <div className="h-4 skeleton rounded w-3/4" />
        <div className="h-4 skeleton rounded w-1/2" />
      </div>
    </div>
  )
}
