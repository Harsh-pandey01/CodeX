import Editor, { useMonaco } from "@monaco-editor/react";
import { useEffect } from "react";
import { useSelector } from "react-redux";

export default function Editorpanel({ language, code, setCode }) {
  const monaco = useMonaco();
  const theme = useSelector((state) => state.theme.theme); // redux state → light / dark

  useEffect(() => {
    if (!monaco) return;

    // define dark theme
    monaco.editor.defineTheme("my-dark", {
      base: "vs-dark",
      inherit: true,
      rules: [],
      colors: {
        "editor.background": "#161616",
        "editor.foreground": "#c9d1d9",
      },
    });

    // define light theme
    monaco.editor.defineTheme("my-light", {
      base: "vs",
      inherit: true,
      rules: [],
      colors: {
        "editor.background": "#ffffff",
        "editor.foreground": "#24292e",
      },
    });
  }, [monaco]);

  // apply theme when redux theme changes
  useEffect(() => {
    if (monaco) {
      monaco.editor.setTheme(theme === "dark" ? "my-dark" : "my-light");
    }
  }, [theme, monaco]);

  return (
    <div className="w-full border border-border h-[calc(100vh-114px)] rounded-md overflow-hidden">
      <Editor
        theme={theme === "dark" ? "my-dark" : "my-light"} // initial
        language={language}
        value={code}
        onChange={(value) => setCode(value)}
        height="100%"
        options={{
          fontSize: 14,
          minimap: { enabled: false },
          automaticLayout: true,
        }}
      />
    </div>
  );
}
