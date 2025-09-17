import { Appbar } from "@/components/Appbar"
import { Textarea } from "@/components/ui/textarea"
import { useRef, useState } from "react";
import { ShinyButton } from "@/components/ui/shiny-button";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { BACKEND_URL } from "@/config";
import { toast } from "sonner";

export const Publish = () => {

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const navigate = useNavigate();



  const descriptionRef = useRef<HTMLTextAreaElement>(null);

  const handleTitleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      descriptionRef.current?.focus();
    }
  };

  const submitPost = async () => {
    if (!title.trim() || !desc.trim()) {
      toast.error("There Is No Title And Content To Publish");
      return;
    }


    try {
      const response = await axios.post(`${BACKEND_URL}/api/v1/blog`, {
        title,
        content: desc
      }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      })
      navigate(`/blog/${response.data.id}`);
    } catch (err) {
      toast.error("There Was A Problem In Publishing The Blog");
    }
  }

  return (
    <div>
      <Appbar userName="Anonymous" />
      <div className="flex flex-col items-center justify-center max-w-4xl mx-auto mt-8">

        <div className="flex w-full  items-center justify-between mb-4">
          <Textarea
            onChange={(e) => {
              setTitle(e.target.value)
            }}
            className="text-5xl font-extrabold resize-none border-none  focus-visible:ring-0 shadow-none leading-relaxed tracking-widest mr-24"
            placeholder="Enter your title."
            onKeyDown={handleTitleKeyDown}
          />
          <ShinyButton
            onClick={submitPost}
            className="bg-yellow-400">Publish</ShinyButton>
        </div>

        <Textarea
          onChange={(e) => {
            setDesc(e.target.value)
          }}
          className="text-xl text-slate-600 resize-none border-none focus-visible:ring-0 shadow-none h-screen leading-relaxed tracking-widest"
          placeholder="Pour your heart into words"
          ref={descriptionRef}
        />
      </div>
    </div>
  )
}