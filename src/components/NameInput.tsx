import { useUser } from "@/contexts/UserContext";
import { KeyboardEvent, useState } from "react";

export const NameInput = () => {
    const userCtx = useUser()
    const [nameInput, setNameInput] = useState("");

    const handleKeyUpAction = (e:KeyboardEvent<HTMLInputElement>) => {
        if(e.code.toLowerCase() === 'enter') {
            if(nameInput.trim() !== '' && nameInput !== "bot") {
                userCtx?.setUser(nameInput.trim())
            }
        }

    }

    return (
        <div className="mt-20 flex flex-col items-center text-white">

            <p className="mb-6 text-2xl font-semibold tracking-wide">
                What’s your name?
            </p>

            <div className="flex items-center gap-3 w-full max-w-md">

                <input
                    value={nameInput}
                    onChange={e => setNameInput(e.target.value)}
                    type="text"
                    placeholder="Enter your name"
                    className="
                        flex-1
                        rounded-lg
                        px-4 py-3
                        bg-black/40
                        border border-white/20
                        text-white
                        placeholder-white/40
                        outline-none
                        transition
                     
                    "
                    onKeyUp={handleKeyUpAction}
                />
            </div>
        </div>
    );
};
