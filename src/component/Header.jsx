import { Moon, Sun } from "lucide-react";
import { motion } from "motion/react";
import { Link, useLocation } from "react-router";
function Header() {
  const { pathname } = new useLocation();

  return (
    <div className="px-2.5 bg-primary/10  text-textSec bg  py-2.5 w-full flex items-center justify-between">
      <div className="flex items-center gap-10">
        <div className="text-text font-text text-2xl">
          <Link to={"/"}>CODEX</Link>
        </div>
        <div className="p-1.5 flex items-center rounded-full bg-secondry border border-border">
          <Moon className="h-4" />
          <Sun className="h-4" />
        </div>
      </div>
      {pathname != "/codex/fast" ? (
        <div>
          <Link
            to={"/codex/fast"}
            className="p-px cursor-pointer text-text  font-grot rounded-sm "
          >
            <motion.button
              whileHover={{
                scale: 1.05,
              }}
              className="bg-green-400  cursor-pointer rounded-sm text-black py-1.5  px-10 "
            >
              <div>Try CodeX</div>
            </motion.button>
          </Link>
        </div>
      ) : (
        ""
      )}
    </div>
  );
}

export default Header;
