"use client";
import Chat from "./components/Chat/Chat";
import { useChat } from "@ai-sdk/react";
import { useEffect, useState } from "react";

const Page: React.FC = () => {
  const {
    messages,
    sendMessage,
    setMessages,
    status,
  } = useChat();
  const [input, setInput] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedInput = input.trim();
    if (!trimmedInput) {
      return;
    }

    await sendMessage({ text: trimmedInput });
    setInput("");
  };

  useEffect(() => {
    if (messages.length < 1) {
      setMessages([
        {
          role: "assistant",
          parts: [
            {
              type: "text",
              text: "Welcome to the Smart Search chatbot!",
            },
          ],
          id: "welcome",
        },
      ]);
    }
  }, [messages, setMessages]);

  useEffect(() => {
    if (messages.length > 0) {
      console.log("[Chat UI Debug] Latest message:", messages[messages.length - 1]);
    }
  }, [messages]);

  return (
    <div className="flex flex-col justify-between h-screen bg-slate-50 mx-auto max-w-full">
      <div className="flex w-full flex-grow overflow-hidden relative bg-gradient-to-b from-slate-50 to-slate-100">
        <Chat
          input={input}
          handleInputChange={handleInputChange}
          handleMessageSubmit={handleSubmit}
          messages={messages}
          status={status}
        />
      </div>
    </div>
  );
};

export default Page;