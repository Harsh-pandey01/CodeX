import Editor, { useMonaco } from "@monaco-editor/react";
import { useEffect } from "react";

function Editorpanel() {
  const monaco = useMonaco();

  useEffect(() => {
    if (!monaco) return;

    // custom dark theme
    monaco.editor.defineTheme("my-dark", {
      base: "vs-dark",
      inherit: true,
      rules: [],
      colors: {
        "editor.background": "#161616", // GitHub style
        "editor.foreground": "#c9d1d9",
      },
    });

    // custom light theme
    monaco.editor.defineTheme("my-light", {
      base: "vs",
      inherit: true,
      rules: [],
      colors: {
        "editor.background": "#F5F5F6",
        "editor.foreground": "#000000",
      },
    });
  }, [monaco]);
  return (
    <div className="w-full border border-border  h-[calc(100vh-114px)]   rounded-md overflow-hidden">
      <Editor
        theme="my-dark"
        language="javascript"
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

export default Editorpanel;
