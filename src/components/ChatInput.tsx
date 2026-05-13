"use client";

import { useState } from "react";

export default function ChatInput({
  onSend,
}: {
  onSend: (text: string) => void;
}) {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (!message.trim()) return;

    onSend(message);

    setMessage("");
  };

  return (
    <div className="border-t border-white/10 p-5 bg-white/5 backdrop-blur-xl flex gap-4">
      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type a message..."
        className="flex-1 bg-black/20 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
      />

      <button
        onClick={handleSend}
        className="bg-cyan-400 text-black px-6 rounded-2xl font-bold hover:scale-105 transition"
      >
        Send
      </button>
    </div>
  );
}