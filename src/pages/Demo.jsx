import React from "react";
import Editorpanel from "../component/Editor";

function Demo() {
  return (
    <div>
      <div className="w-full gap-10 flex items-center justify-between px-5 py-2.5">
        <div className="font-grot">
          Code , Run and Enjoy .{" "}
          <span className="font-semibold font-text text-blue-400 cursor-pointer hover:underline">
            Register
          </span>{" "}
          /{" "}
          <span className="font-semibold font-text text-blue-400 cursor-pointer hover:underline">
            Login
          </span>{" "}
          for more personalized experience .
        </div>
        <div className="flex items-center gap-10">
          <div>
            <select
              className="px-5 py-2 bg-primary/70 rounded-sm border border-border text-sm font-grot"
              name="language"
              id="language"
            >
              <option value="javascript">Javascript</option>
              <option value="java">Java</option>
              <option value="python">Python</option>
              <option value="cpp">C++</option>
            </select>
          </div>
          <div className="px-5 cursor-pointer py-1.5 font-text text-sm bg-blue-400 text-white rounded-sm">
            Run Code
          </div>
        </div>
      </div>
      <div className="w-full grid grid-cols-[3fr_1fr] gap-1 h-full">
        <Editorpanel />
        <div className="w-full h-full grid grid-rows-2 gap-5">
          <div className="px-2 flex gap-2 flex-col text-text font-text">
            <h1>Input </h1>
            <textarea
              className="w-full flex-1 h-full bg-primary/20 px-2.5 text-sm font-text py-2.5 placeholder:text-xs"
              placeholder="Enter inputs here"
            ></textarea>
          </div>
          <div className="px-2 gap-2 flex flex-col text-text font-text">
            <h1>Output </h1>
            <textarea
              className="w-full flex-1 h-full bg-primary/20 outline-none"
              readOnly
            ></textarea>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Demo;
