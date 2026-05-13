"use client";

import { useState } from "react";

import MessageBubble from "./MessageBubble";
import { Message } from "@/types/message";
import { initialMessages } from "@/lib/messages";

import ChatInput from "./ChatInput";

export default function ChatWindow({
  activeRoom,
}: {
  activeRoom: string;
}) {
  const [messages, setMessages] =
    useState<Message[]>(initialMessages);

  const [typing, setTyping] = useState(false);

  const fakeReplies = [
    `Welcome to ${activeRoom} 🚀`,
    `${activeRoom} room is active 🔥`,
    `Premium UI bro 😎`,
    `Realtime feeling awesome 👏`,
  ];

  const handleSend = (text: string) => {
    const newMessage: Message = {
      id: Date.now(),
      user: "You",
      text,
      time: "Now",
      mine: true,
    };

    setMessages((prev) => [...prev, newMessage]);

    setTyping(true);

    setTimeout(() => {
      const reply: Message = {
        id: Date.now(),
        user: "AI Bot",
        text:
          fakeReplies[
            Math.floor(
              Math.random() * fakeReplies.length
            )
          ],
        time: "Now",
      };

      setMessages((prev) => [...prev, reply]);

      setTyping(false);
    }, 1500);
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* ROOM TITLE */}
      <div className="px-6 pt-4 text-cyan-400 font-semibold">
        #{activeRoom}
      </div>

      {/* MESSAGES */}
      <div className="flex-1 p-6 overflow-y-auto space-y-5">
        {messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            message={msg}
          />
        ))}

        {typing && (
          <div className="text-sm text-gray-400 animate-pulse">
            AI Bot is typing...
          </div>
        )}
      </div>

      {/* INPUT */}
      <div className="p-5">
        <ChatInput onSend={handleSend} />
      </div>
    </div>
  );
}