"use client";

import { motion } from "framer-motion";

const rooms = [
  {
    name: "General Chat",
    users: 18,
  },

  {
    name: "Developers",
    users: 24,
  },

  {
    name: "AI Community",
    users: 12,
  },

  {
    name: "Gaming",
    users: 31,
  },
];

type Props = {
  activeRoom: string;
  setActiveRoom: (room: string) => void;
};

export default function Sidebar({
  activeRoom,
  setActiveRoom,
}: Props) {
  return (
    <motion.div
      initial={{ x: -40, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="w-[300px] border-r border-white/10 bg-white/5 backdrop-blur-2xl p-6"
    >
      <h1 className="text-3xl font-bold mb-10">
        💬 Chat App
      </h1>

      <div className="space-y-4">
        {rooms.map((room) => (
          <button
            key={room.name}
            onClick={() => setActiveRoom(room.name)}
            className={`w-full p-5 rounded-3xl transition-all border cursor-pointer text-left
              
              ${
                activeRoom === room.name
                  ? "bg-cyan-400 text-black border-cyan-400 scale-105"
                  : "bg-white/5 border-white/10 hover:bg-cyan-400 hover:text-black hover:scale-105"
              }
            `}
          >
            <div className="flex justify-between items-center">
              <p className="font-semibold">
                {room.name}
              </p>

              <span className="text-sm">
                {room.users} 👥
              </span>
            </div>
          </button>
        ))}
      </div>
    </motion.div>
  );
}