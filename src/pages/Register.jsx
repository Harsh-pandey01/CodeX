import { Link } from "react-router";

function Register() {
  return (
    <div className="py-5 flex items-center justify-center">
      <div className="w-sm bg-primary/20 border border-border rounded-sm px-2.5 py-3">
        <h1 className="text-xl font-semibold text-center text-text font-grot">
          Register
        </h1>

        <div className="mt-5">
          <label htmlFor="email" className="inline-block text-xs font-grot">
            EMAIL
          </label>
          <input
            type="email"
            className="bg-secondry w-full text-sm placeholder:text-xs font-text px-2 py-1.5 mt-1 rounded-sm border outline-none border-border "
            placeholder="user email"
          />
        </div>
        <div className="mt-1">
          <label htmlFor="password" className="inline-block text-xs font-grot">
            PASSWORD
          </label>
          <input
            type="password"
            className="bg-secondry w-full text-sm placeholder:text-xs font-text px-2 py-1.5 mt-1 rounded-sm border outline-none border-border "
            placeholder="enter password"
          />
        </div>
        <div className="mt-1">
          <label
            htmlFor="confirmPassword"
            className="inline-block text-xs font-grot"
          >
            CONFIRM PASSWORD
          </label>
          <input
            type="confirmPassword"
            className="bg-secondry w-full text-sm font-text px-2 py-1.5 mt-1 placeholder:text-xs rounded-sm border outline-none border-border "
            placeholder="confirm password"
          />
        </div>
        <button className=" px-15 py-1 mt-5 rounded-xs cursor-pointer bg-blue-400 ">
          Register Now
        </button>

        <div className="mt-10 flex items-center justify-center gap-2 bg-primary/30 border border-border font-text cursor-pointer text-sm  text-center py-2 rounded-md">
          <img className="h-5 " src="google.png" alt="" />
          Login with google
        </div>
        <div className="mt-5 text-center font-grot ">
          Already have account ?{" "}
          <span className="underline hover:text-blue-400 cursor-pointer">
            <Link to={"/login"}>Login Now</Link>
          </span>
        </div>
      </div>
    </div>
  );
}

export default Register;
