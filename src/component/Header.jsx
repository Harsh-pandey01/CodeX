import { Moon, Sun } from "lucide-react";
import { motion } from "motion/react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation } from "react-router";
import { toggleTheme } from "../store/slices/themeSlice";
function Header() {
  const { pathname } = new useLocation();
  const dispatch = useDispatch();
  const { theme } = useSelector((state) => state.theme);

  return (
    <div className="px-2.5 bg-primary/10  text-textSec bg  py-2.5 w-full flex items-center justify-between">
      <div className="flex items-center gap-10">
        <div className="text-text font-text text-2xl">
          <Link to={"/"}>CODEX</Link>
        </div>
        <div className="h-8 w-8 justify-center cursor-pointer flex items-center rounded-full bg-secondry border border-border">
          {theme == "dark" ? (
            <Moon
              onClick={() => {
                dispatch(toggleTheme());
              }}
              className="h-4"
            />
          ) : (
            <Sun
              onClick={() => {
                dispatch(toggleTheme());
              }}
              className="h-4"
            />
          )}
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
