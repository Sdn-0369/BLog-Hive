import { Appbar } from "@/components/Appbar";

import { Fullblog } from "@/components/Fullblog";
import { SinBlogSkeleton } from "@/components/SinBlogSkeleton";
import { useBlog } from "@/hooks/customhook"
import { useParams } from "react-router-dom";



export const Blog = () => {
  const { id } = useParams();

  const { loading, blog } = useBlog({
    id: id || ""
  });

  if (loading || !blog) {
    return (
      <div>
        <Appbar userName="Anonymous"></Appbar>
        <SinBlogSkeleton></SinBlogSkeleton>
      </div>
    )
  }





  return (
    <div className="bg-slate-200 min-h-screen">
      <Appbar userName={blog.author.name}></Appbar>
      <div className="">
        <Fullblog blog={blog}></Fullblog>
      </div>
    </div>
  )
}