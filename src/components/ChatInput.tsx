'use client'

import { useChat } from "@/contexts/ChatContext"
import { KeyboardEvent, useState } from "react"

type Props = {
    name: string
}
export const ChatInput = ({ name }: Props) => {
    const chatCtx = useChat()
    const [textInput, setTextInput] = useState('');


    const handleKeyAction =  (e:KeyboardEvent<HTMLInputElement>)  => {
        if(e.code.toLowerCase() === 'enter') {
            if(textInput !== '') {
                chatCtx?.addMessage(name,textInput)
                setTextInput('');
            }
        }
    }
    return (
        <input
            type="text"
            value={textInput}
            placeholder={`${name} type a message and press enter`}
            className="
                        bg-black/40
                        text-white
                        border border-white/20
                        rounded-lg
                        px-4 py-2
                        outline-none
                        transition
                    "
            onChange={e => setTextInput(e.target.value)}
            onKeyUp={handleKeyAction}
        />
    )
}