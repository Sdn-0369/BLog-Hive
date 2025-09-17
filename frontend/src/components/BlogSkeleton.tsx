import { Skeleton } from "@/components/ui/skeleton"

export function BlogSkeleton() {
  return (
    <div className="p-4 border-b-2 w-full">

      <div className="flex items-center space-x-4">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-[150px]" />
          <Skeleton className="h-4 w-[100px]" />
        </div>
      </div>


      <div className="mt-4">
        <Skeleton className="h-8 w-3/4" />
      </div>


      <div className="mt-2 space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>


      <div className="flex items-center mt-4 space-x-4">
        <Skeleton className="h-6 w-16 rounded-full" />
        <Skeleton className="h-4 w-[100px]" />
      </div>
    </div>
  )
}