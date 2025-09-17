import {
  Card,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface blogProps {
  authorName: string;
  title: string;
  content: string;
  publishedDate: string;
  id: string;
}

export const Blogcomponent = ({
  authorName,
  title,
  content,
  publishedDate,
}: blogProps) => {

  const getInitials = (name?: string) => {
    if (!name) return "AN";
    const parts = name.split(' ');
    if (parts.length > 1) {
      return `${parts[0][0]}${parts[1][0]}`;
    }
    return name[0] || '';
  }

  return (
    <Card className="cursor-pointer w-full border-0 border-b-2 pb-4 shadow-none rounded-2xl">
      <CardHeader>
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>{getInitials(authorName).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div>
            <div className="font-semibold">{authorName}</div>
            <div className="text-sm text-gray-500">{publishedDate}</div>
          </div>
        </div>
        <CardTitle className="pt-3 text-2xl font-bold">{title}</CardTitle>

        <p className="text-gray-600 leading-relaxed tracking-widest mt-3">
          {content.split(' ').length > 40
            ? content.split(' ').slice(0, 40).join(' ') + '...'
            : content}
        </p>
      </CardHeader>

      <CardFooter className="flex gap-3">
        <Badge
          variant="secondary"
          className="rounded-full px-2.5 py-0.5 text-xs font-medium"
        >
          Story
        </Badge>
        <div className="text-slate-500 text-sm font-thin">
          {`${Math.ceil(content.length / 100)} minute(s) read`}
        </div>
      </CardFooter>
    </Card>
  );
};