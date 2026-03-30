import { UIMessage } from "ai";
import { useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";

export default function Messages({ messages }: { messages: UIMessage[] }) {
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);
  return (
    <div
      className="border border-slate-200 bg-white/80 rounded-xl overflow-y-scroll flex-grow flex-col justify-end p-2"
      style={{ scrollbarWidth: "none" }}
    >
      {messages.map((msg, index) => {
        // UIMessage parts can include non-text data; only render text parts in markdown.
        const textContent = msg.parts
          .filter((part) => part.type === "text")
          .map((part) => part.text)
          .join("\n");

        const fallbackTextContent = msg.parts
          .flatMap((part) =>
            "text" in part && typeof part.text === "string" ? [part.text] : [],
          )
          .join("\n");

        const visibleContent = textContent || fallbackTextContent;

        return (
        <div
          key={index}
          className={`${
            msg.role === "assistant"
              ? "bg-emerald-50 border-emerald-200"
              : "bg-sky-50 border-sky-200"
          } my-2 p-3 shadow-sm hover:shadow transition-shadow duration-200 flex slide-in-bottom border`}
        >
          <div className="p-2 border-r border-slate-300 flex items-center">
            {msg.role === "assistant" ? "🤖" : "🧒🏻"}
          </div>
          <div className="ml-2 text-slate-700">
            {visibleContent ? (
              <ReactMarkdown>{visibleContent}</ReactMarkdown>
            ) : (
              <pre className="text-xs whitespace-pre-wrap break-words">
                {JSON.stringify(msg.parts, null, 2)}
              </pre>
            )}
          </div>
        </div>
        );
      })}
      <div ref={messagesEndRef} />
    </div>
  );
}