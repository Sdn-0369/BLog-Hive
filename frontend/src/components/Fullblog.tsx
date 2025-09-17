import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { Blogs } from "@/hooks/customhook"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useMemo } from "react";

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

const CatchPhrases = [
  "Insights from a curious mind.",
  "Exploring the world, one word at a time.",
  "Thoughts, stories, and ideas.",
  "Your daily dose of inspiration.",
  "Crafting narratives that matter."
];

export const Fullblog = ({ blog }: { blog: Blogs }) => {

  const renderPhrase = useMemo(() => {
    let hash = 0;
    for (let i = 0; i < blog.id.length; i++) {
      hash = blog.id.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash % CatchPhrases.length);
    return CatchPhrases[index];

  }, [blog.id])

  return (

    <div className="flex justify-center mt-10 gap-8 items-start">
      <Card className=" w-1/2">
        <CardHeader>
          <CardTitle className="font-extrabold text-4xl">{blog.title}</CardTitle>
          <CardDescription>{formatDate(blog.publishedAt)}</CardDescription>

        </CardHeader>
        <CardContent className="text-lg leading-relaxed tracking-widest text-slate-600 mt-0">
          <p>{blog.content}</p>

          <p>...</p>
          <p>...</p>
        </CardContent>

      </Card>

      <Card className="w-1/4 sticky top-24">
        <CardHeader>
          <div className="mb-1 text-sm">
            AUTHOR
          </div>
          <div className="flex pl-3 ">
            <Avatar className="mr-2">
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>{(blog.author.name?.[0] || 'A').toUpperCase()}</AvatarFallback>
            </Avatar>
            <CardTitle className="pt-3">{blog.author.name || "Anonymous"}</CardTitle>
          </div>
          <div>
            <CardDescription className="">{renderPhrase}</CardDescription>
          </div>
        </CardHeader>
      </Card>
    </div>
  )
}