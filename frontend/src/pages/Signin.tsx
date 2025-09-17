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
import { signinInput } from "sdn_common"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import { toast } from "sonner"
import { BACKEND_URL } from "@/config"


export const Signin = () => {

  const [postInputs, setpostInputs] = useState<signinInput>({
    username: "",
    password: ""
  });

  const navigate = useNavigate();
  async function sendRequest() {

    try {
      const res = await axios.post(`${BACKEND_URL}/api/v1/user/signin`, postInputs);
      const jwt = res.data.jwt;
      localStorage.setItem("token", jwt);
      navigate("/blogs");
    }
    catch (e) {
      toast.error("Signin failed! Please check your details");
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
            <CardTitle className="text-3xl">Login to your account</CardTitle>
            <CardDescription>Don't have an account? <Link className="underline" to={"/signup"}>Signup</Link ></CardDescription>
          </CardHeader>

          <form onSubmit={handleSubmit}>
            <CardContent>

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
              <Button type="submit" className="w-full h-11">Signin</Button>
            </CardFooter>
          </form>

        </Card>

      </div>

      <Quote />

    </div>
  )
}