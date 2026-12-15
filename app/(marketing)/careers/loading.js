import { PageHeroSkeleton, Skeleton } from "@/components/ui/Skeleton";

export default function CareersLoading() {
  return (
    <div>
      <PageHeroSkeleton />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-2 lg:px-6">
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24 w-full rounded-2xl" />
          ))}
        </div>
        <Skeleton className="h-[28rem] w-full rounded-2xl" />
      </div>
    </div>
  );
}
