import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Quote } from "@/components/ui/Quote"
import { Link } from "react-router-dom"
import { signupInput } from "sdn_common"
import { useState } from "react"
import { BACKEND_URL } from "@/config"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { toast } from "sonner"

export const Signup = () => {
  const [postInputs, setpostInputs] = useState<signupInput>({
    name: "",
    username: "",
    password: ""
  });

  const navigate = useNavigate();
  async function sendRequest() {
    try {
      const res = await axios.post(`${BACKEND_URL}/api/v1/user/signup`, postInputs);
      const jwt = res.data.jwt;
      localStorage.setItem("token", jwt);
      navigate("/blogs");
    }
    catch (e) {
      toast.error("Oops! We couldn’t sign you up. Please try again.");
    }
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    sendRequest();
  }

  return (
    <div className="flex h-screen">
      <div className="w-full lg:w-1/2 flex justify-center items-center">
        <Card className="p-14 w-full max-w-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl">Create an account</CardTitle>
            <CardDescription>Already have an account? <Link className="underline" to={"/signin"}>Login</Link ></CardDescription>
          </CardHeader>


          <form onSubmit={handleSubmit}>
            <CardContent>
              <div className="font-bold">Username</div>
              <Input onChange={(e) => {
                setpostInputs({
                  ...postInputs,
                  name: e.target.value
                })
              }} id="username" className="mt-2 h-11" placeholder="Enter your username" />

              <div className="font-bold mt-4">Email</div>
              <Input id="email" onChange={(e) => {
                setpostInputs({
                  ...postInputs,
                  username: e.target.value
                })
              }} type="email" className="mt-2 h-11" placeholder="Enter your email" />

              <div className="font-bold mt-4">Password</div>
              <Input onChange={(e) => {
                setpostInputs({
                  ...postInputs,
                  password: e.target.value
                })
              }} className="mt-2 h-11" id="password" type="password" placeholder="Enter your password" />
            </CardContent>

            <CardFooter>
              <Button type="submit" className="w-full h-11">Signup</Button>
            </CardFooter>
          </form>

        </Card>
      </div>
      <Quote />
    </div>
  )
}