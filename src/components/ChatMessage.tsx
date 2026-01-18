import { useChat } from "@/contexts/ChatContext";
import { useUser } from "@/contexts/UserContext";

export const ChatMessage = () => {
    const chatHistory = useChat();
    const userCtx = useUser();

    return (
        <div className="flex flex-col gap-3">
            {chatHistory.chat.map(item => {
                const isMe = item.user === userCtx.user;

                return (
                    <div
                        key={item.id}
                        className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                    >
                        <div
                            className={`
                                max-w-[75%]
                                px-4 py-2
                                text-sm
                                text-white
                                rounded-2xl
                                ${isMe
                                    ? "bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] rounded-br-md"
                                    : "bg-white/20 text-white rounded-bl-md"
                                }
                            `}
                        >
                            <p className="break-words">{item.text}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};
