
import { Link } from "react-router-dom";


import { MovingBorderDemo } from "./MovingBorderDemo";


export const HomeBar = () => {


  return (
    <div className="flex justify-between items-center w-full p-4 border-b gap bg-slate-100 ga">

      <div className="text-lg font-bold cursor-pointer">
        BLog Hive
      </div>

      <div className="flex items-center gap-4">
        <div>
          <Link to={"/Signup"}>
            <MovingBorderDemo>SignUp</MovingBorderDemo>
          </Link>
        </div>
        <div>
          <Link to={"/Signin"}>
            <MovingBorderDemo>SignIn</MovingBorderDemo>
          </Link>
        </div>
      </div>
    </div>
  )
}