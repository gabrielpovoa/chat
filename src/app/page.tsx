'use client'

import { Chat } from "@/components/Chat";
import { ChatProvider } from "@/contexts/ChatContext";
import { UserProvider } from "@/contexts/UserContext";

export default function Home() {
  return (
    <div className="container mx-auto flex flex-col items-center justify-center p-9 max-w-lg">
      <UserProvider>
        <ChatProvider>
          <h1 className="text-white text-2xl text-cnter">Chat</h1>

          <Chat/>
        </ChatProvider>
      </UserProvider>
    </div>
  );
}