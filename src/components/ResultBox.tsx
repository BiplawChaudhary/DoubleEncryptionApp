import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

const ResultBox = ({
  label,
  content,
  accent,
}: {
  label: string;
  content: string;
  accent: string;
}) => {
  const [copied, setCopied] = useState(false);
  const [editableContent, setEditableContent] = useState(content);

  useEffect(() => {
    setEditableContent(content);
  }, [content]);

  const fallbackCopy = (text: string): void => {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
    setCopied(true);
  };

  const handleCopy = (): void => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(editableContent)
        .then(() => setCopied(true))
        .catch(() => fallbackCopy(content));
    } else {
      fallbackCopy(content);
    }
    setTimeout(() => setCopied(false), 2000);
  };

  const isPurple = accent === "purple";

  return (
    <div
      className={`result-in  mt-4 rounded-2xl p-5 border
      ${
        isPurple
          ? "bg-indigo-100 border-indigo-200"
          : "bg-pink-50/60 border-pink-200"
      }`}
    >
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2">
          <div
            className={`w-2 h-2 rounded-full
            ${isPurple ? "bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.6)]" : "bg-pink-400 shadow-[0_0_8px_rgba(236,72,153,0.6)]"}`}
          />
          <span
            className={`mono text-sm tracking-widest uppercase font-medium
            ${isPurple ? "text-indigo-500" : "text-pink-500"}`}
          >
            {label}
          </span>
        </div>

        <button
          onClick={handleCopy}
          className={`flex items-center gap-1.5 bg-transparent border-none cursor-pointer mono text-sm  tracking-wide transition-colors duration-200
            ${copied ? "text-emerald-500" : isPurple ? "text-indigo-400 hover:text-indigo-600" : "text-pink-400 hover:text-pink-600"}`}
        >
          {copied ? <Check size={20} /> : <Copy size={20} />}
          {copied ? "copied!" : "copy"}
        </button>
      </div>
      {/* <pre
        className={`m-0 mono text-lg leading-relaxed whitespace-pre-wrap break-all max-h-56 overflow-y-auto
        ${isPurple ? "text-indigo-700" : "text-pink-700"}`}
      >
        {content}
      </pre> */}
      <textarea
        value={editableContent}
        onChange={(e) => setEditableContent(e.target.value)}
        className={`w-full m-0 p-0 mono text-lg leading-relaxed whitespace-pre-wrap break-all h-56 max-h-56 bg-transparent border-none outline-none resize-none overflow-y-auto focus:ring-0
        ${isPurple ? "text-indigo-700" : "text-pink-700"}`}
        spellCheck="false"
      />
    </div>
  );
};

export default ResultBox;
