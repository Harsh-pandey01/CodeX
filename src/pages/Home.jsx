import { MoveRight } from "lucide-react";
import { Link } from "react-router";

import { motion } from "motion/react";
function Home() {
  return (
    <div className="w-full px-2.5 text-center">
      <div className="bg-green-400/20 text-xs mt-20 border rounded-md border-dotted border-green-400 px-10 w-fit mx-auto py-2">
        Under Development
      </div>

      <div className="pt-10 text-4xl font-grot">Codex</div>
      <h1 className="text-xl text-textSec py-2 font-text">
        An online code editor that helps you to code fast without worry .
      </h1>
      <div className="max-w-2xl flex items-center gap-5 justify-center mx-auto mt-5">
        <div>
          <img src="js.png" alt="" />
        </div>
        <div>
          <img className="h-12" src="py.png" alt="" />
        </div>
        <div>
          <img className="h-12" src="java.png" alt="" />
        </div>
        <div>
          <img className="h-12" src="cplus.png" alt="" />
        </div>
      </div>

      <div className="mt-10 text-2xl font-grot">
        <h1>Why Codex ?</h1>
        <p className="text-textSec font-text text-xl mt-2.5">
          If you just want to solve a problem , without login ?{" "}
          <Link to={"codex/fast"} className="text-green-400 cursor-pointer">
            Try Codex
          </Link>
          <span className="ml-2">(Available)</span>
        </p>
        <p className="text-textSec font-text text-xl mt-2.5">
          If you want to track problems and have personalised experience ?{" "}
          <span className="text-blue-400 cursor-pointer">
            {" "}
            <Link to={"/"}> Register </Link>/ <Link to={"/"}>Login</Link>
          </span>{" "}
          <span>( under development )</span>.
        </p>
      </div>
      <div className="max-w-2xl flex mt-10 items-center justify-center gap-5 font-grot text-textSec mx-auto">
        <div>LOGIN</div>
        <div>
          <MoveRight />
        </div>
        <div>CREATE PROBLEM</div>
        <div>
          <MoveRight />
        </div>
        <div>SOLVE PROBLEM</div>
        <div>
          <MoveRight />
        </div>
        <div>ENJOY</div>
      </div>

      <div className="mt-20 pb-10 w-full px-5 perspective-distant">
        <motion.div
          initial={{
            rotate: 0,
          }}
          animate={{
            rotateX: 18,
            scale: 1.05,
          }}
          whileHover={{
            rotateX: 0,
            scale: 1,
          }}
          className="max-w-5xl mx-auto p-2 border border-border rounded-md"
        >
          <img className="w-full h-130 rounded-md" src="demo.png" alt="" />
        </motion.div>
      </div>
    </div>
  );
}

export default Home;
