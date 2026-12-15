import { PageHeroSkeleton, ProductGridSkeleton, Skeleton } from "@/components/ui/Skeleton";

export default function ProductsLoading() {
  return (
    <div>
      <PageHeroSkeleton />
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
        <Skeleton className="mb-8 h-28 w-full rounded-2xl" />
        <ProductGridSkeleton />
      </div>
    </div>
  );
}
