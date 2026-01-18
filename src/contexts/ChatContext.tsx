import { ChatReducer } from "@/reducers/ChatReducer";
import { ChatType } from "@/types/ChatType";
import { createContext, ReactNode, useContext, useReducer } from "react";

type ChatHistory = {
    chat: ChatType[],

    addMessage: (user:string, text:string) => void,

    // Create fuction to update 'n delete messages
}

export const ChatContext = createContext<ChatHistory | null >(null);

export const ChatProvider = ({children}:{children:ReactNode}) => {
    const [chat,dispatch] = useReducer(ChatReducer,[]);

    const addMessage = (user:string,text:string) => {
        dispatch({
            type:"add",
            payload: {user,text}
        })
    }

    return(
        <ChatContext.Provider value={{chat, addMessage}}>
            {children}
        </ChatContext.Provider>
    )
}

export const useChat = () => {
    const context = useContext(ChatContext);

    if (!context) {
        throw new Error("useChat must be used within a ChatProvider");
    }

    return context;
};
