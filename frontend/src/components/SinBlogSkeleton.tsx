import { Skeleton } from "@/components/ui/skeleton"

export const SinBlogSkeleton = () => {
  return (

    <div className="grid grid-cols-3 gap-8 max-w-6xl mx-auto mt-8 px-4">


      <div className="col-span-2">

        <Skeleton className="h-12 w-full" />

        <Skeleton className="h-4 w-1/4 mt-4" />


        <div className="space-y-4 mt-8">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-11/12" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-11/12" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-11/12" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-full" />
        </div>
      </div>

      {/* 3. Right column for the author card */}
      <div className="col-span-1">
        {/* "AUTHOR" Label Skeleton */}
        <Skeleton className="h-4 w-1/3 mb-4" />

        {/* Author Info Skeleton */}
        <div className="flex items-center">
          <Skeleton className="h-12 w-12 rounded-full mr-3" />
          <Skeleton className="h-6 w-1/2" />
        </div>

        {/* Catchphrase Skeleton */}
        <div className="mt-4 space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      </div>

    </div>
  )
}