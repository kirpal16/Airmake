import { PageHeroSkeleton, Skeleton } from "@/components/ui/Skeleton";

export default function ContactLoading() {
  return (
    <div>
      <PageHeroSkeleton />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-2 lg:px-6">
        <Skeleton className="h-[32rem] w-full rounded-2xl" />
        <div className="space-y-6">
          <Skeleton className="h-48 w-full rounded-2xl" />
          <Skeleton className="h-40 w-full rounded-2xl" />
        </div>
      </div>
    </div>
  );
}
