import { useUser } from "@/contexts/UserContext";
import { NameInput } from "./NameInput";
import { ChatInput } from "./ChatInput";
import { useChat } from "@/contexts/ChatContext";
import { useState } from "react";
import { ChatMessage } from "./ChatMessage";

export const Chat = () => {
    const userCtx = useUser();
    const chatHistory = useChat();

    if (!userCtx.user) return <NameInput />;

    return (
        <div className="flex flex-col border border-white/10 rounded-2xl shadow-xl h-[500px] w-full max-w-2xl bg-black/50 backdrop-blur-md">

            {/* Header */}
            <div className="flex items-center gap-3 border-b border-white/10 px-6 py-4">

                {/* Online indicator */}
                <span className="relative flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75 animate-ping" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500" />
                </span>

                {/* Username */}
                <h1 className="uppercase text-lg font-semibold tracking-wide text-white">
                    {userCtx.user}
                </h1>
            </div>

            {/* Messages area */}
            <div className="flex-1 px-6 py-4 overflow-y-auto">
                <ChatMessage/>
            </div>

            {/* Inputs */}
            <div className="border-t border-white/10 px-6 py-4 flex flex-col gap-3">
                <ChatInput name={userCtx.user} />
                <ChatInput name='Bot' />
            </div>
        </div>
    );
};
