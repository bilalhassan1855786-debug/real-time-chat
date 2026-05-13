"use client";

import { motion } from "framer-motion";
import { Message } from "@/types/message";

export default function MessageBubble({
  message,
}: {
  message: Message;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex ${
        message.mine ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-[400px] p-4 rounded-3xl shadow-lg ${
          message.mine
            ? "bg-cyan-400 text-black"
            : "bg-white/10 border border-white/10"
        }`}
      >
        <p className="font-semibold text-sm">
          {message.user}
        </p>

        <p className="mt-1">{message.text}</p>

        <p className="text-xs opacity-70 mt-2">
          {message.time}
        </p>
      </div>
    </motion.div>
  );
}