import { Blogcomponent } from "@/components/Blogcomponent";
import { Appbar } from "@/components/Appbar";
import { useBlogs } from "@/hooks/customhook";
import { Link } from "react-router-dom";
import { BlogSkeleton } from "@/components/BlogSkeleton";


export const Blogs = () => {
  const { loading, blogs } = useBlogs();

  if (loading) {
    return (
      <div className="bg-slate-200 min-h-screen">
        <Appbar userName="Anonymous" />

        <div className="flex flex-col items-center p-4 gap-8 max-w-2xl mx-auto mt-8">
          <BlogSkeleton />
          <BlogSkeleton />
          <BlogSkeleton />
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };


  return (
    <div className="bg-slate-200">
      <Appbar userName={"Anonymous"} />
      <div className="flex flex-col items-center p-4 gap-4">
        {blogs.map(blog => (
          <Link to={`/blog/${blog.id}`} key={blog.id} className="w-full max-w-2xl">
            <Blogcomponent
              id={blog.id}
              authorName={blog.author.name || "Anonymous"}
              title={blog.title}
              content={blog.content}
              publishedDate={formatDate(blog.publishedAt)}
            />
          </Link>
        ))}
      </div>
    </div>
  );
};