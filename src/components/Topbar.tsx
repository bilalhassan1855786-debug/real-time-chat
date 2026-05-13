"use client";

import { motion } from "framer-motion";

export default function Topbar({
  activeRoom,
}: {
  activeRoom: string;
}) {
  return (
    <motion.div
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="flex items-center justify-between border-b border-white/10 p-5 bg-white/5 backdrop-blur-xl"
    >
      <div>
        <h2 className="text-2xl font-bold">
          {activeRoom}
        </h2>

        <div className="flex items-center gap-2 mt-1">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />

          <p className="text-sm text-green-400">
            Active Room
          </p>
        </div>
      </div>

      <button className="bg-cyan-400 text-black px-5 py-2 rounded-xl font-semibold">
        New Chat
      </button>
    </motion.div>
  );
}