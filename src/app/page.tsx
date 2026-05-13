"use client";

import { useState } from "react";

import Sidebar from "@/components/Sidebar";
import ChatWindow from "@/components/ChatWindow";
import Topbar from "@/components/Topbar";

export default function Home() {
  const [activeRoom, setActiveRoom] =
    useState("Developers");

  return (
    <div className="flex h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-black">
      {/* SIDEBAR */}
      <Sidebar
        activeRoom={activeRoom}
        setActiveRoom={setActiveRoom}
      />

      {/* MAIN */}
      <div className="flex-1 flex flex-col">
        <Topbar activeRoom={activeRoom} />

        <ChatWindow activeRoom={activeRoom} />
      </div>
    </div>
  );
}