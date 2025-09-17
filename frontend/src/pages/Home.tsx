
import { HomeBar } from "@/components/HomeBar";
import { WobbleCardDemo } from "@/components/WobbleCardDemo"

export const Home = () => {
  return (

    <div className="flex flex-col gap-5">
      <div>
        <HomeBar />
      </div>
      <div>
        <WobbleCardDemo />
      </div>
    </div>
  )
}