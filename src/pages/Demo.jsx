import React, { useState } from "react";
import Editorpanel from "../component/Editor";

const defaultCodes = {
  javascript: `console.log("Hello World");`,
  python: `print("Hello World")`,
  java: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello World");
    }
}`,
  cpp: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello World";
    return 0;
}`,
};

export default function Demo() {
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState(defaultCodes["javascript"]);
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const handleLanguageChange = (e) => {
    const lang = e.target.value;
    setLanguage(lang);
    setCode(defaultCodes[lang]); // assigns default code when language changes
  };
  const languageMap = { cpp: 54, java: 62, javascript: 63, python: 71 };
  const runCode = async () => {
    setOutput("⏳ Running...");
    try {
      const res = await fetch(
        "https://judge0-ce.p.rapidapi.com/submissions?base64_encoded=false&wait=true",
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com",
            "X-RapidAPI-Key":
              "f1023d363emsha6a7e13fc9ca38ep1e95dejsn3f6397bfcb48",
          },
          body: JSON.stringify({
            language_id: languageMap[language],
            source_code: code,
            stdin: input,
          }),
        }
      );

      const result = await res.json();

      if (result.stderr) setOutput(result.stderr);
      else if (result.compile_output) setOutput(result.compile_output);
      else setOutput(result.stdout || "⚠ No output");
    } catch (err) {
      setOutput("❌ Execution Error: " + err.message);
    }
  };

  return (
    <div className="px-3">
      <div className="w-full flex-col md:flex-row gap-2 items-start md:gap-10 flex md:items-center justify-between py-2.5">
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
              value={language}
              onChange={handleLanguageChange}
            >
              <option value="javascript">Javascript</option>
              <option value="java">Java</option>
              <option value="python">Python</option>
              <option value="cpp">C++</option>
            </select>
          </div>

          <button
            onClick={runCode}
            className="px-5 cursor-pointer py-1.5 font-text text-sm bg-blue-400 text-white rounded-sm"
          >
            Run Code
          </button>
        </div>
      </div>

      <div className="w-full grid md:grid-cols-[3fr_1fr] gap-2.5 md:gap-1 h-full">
        <Editorpanel language={language} code={code} setCode={setCode} />

        <div className="w-full h-full grid grid-rows-2 gap-5">
          <div className="px-2 flex gap-2 flex-col text-text font-text">
            <h1>Input </h1>
            <textarea
              className="w-full flex-1 h-full bg-primary/60 px-2.5 text-sm font-text py-2.5"
              placeholder="Enter inputs here"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            ></textarea>
          </div>

          <div className="px-2 gap-2 flex flex-col text-text font-text">
            <h1>Output </h1>
            <textarea
              className="w-full flex-1 h-full bg-primary/60 outline-none"
              readOnly
              value={output}
            ></textarea>
          </div>
        </div>
      </div>
    </div>
  );
}
