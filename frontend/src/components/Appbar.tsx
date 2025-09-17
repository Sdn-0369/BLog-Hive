import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button"


export const Appbar = ({ userName }: { userName: string }) => {

  const getInitials = (name?: string) => {
    if (!name) return "U";
    const parts = name.split(' ');
    if (parts.length > 1) {
      return `${parts[0][0]}${parts[1][0]}`;
    }
    return name[0] || '';
  }

  return (
    <div className="flex justify-between items-center w-full p-4 border-b bg-white">
      <Link to={'/blogs'}>
        <div className="text-lg font-bold cursor-pointer">
          BLog Hive
        </div>
      </Link>
      <div className="flex items-center">
        <Link to={"/publish"}>
          <Button className="bg-green-700 rounded-full">Transcribe</Button>
        </Link>
        <Avatar className="cursor-pointer ml-8">
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback>{getInitials(userName).toUpperCase()}</AvatarFallback>
        </Avatar>
      </div>
    </div>
  )
}