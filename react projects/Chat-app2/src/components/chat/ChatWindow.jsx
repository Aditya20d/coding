import ChatInput from "./ChatInput.jsx"
import { useState } from "react";
import { MessageList } from "./MessageList.jsx";

export default function ChatWindow() {
  const [input, setInput] = useState("");
  return (
    <section className="flex-1 flex flex-col bg-black/40 relative backdrop-blur-md h-full w-full">
      {/* Header */}
      <header className="p-5 border-b border-white/10 flex items-center justify-between z-10 bg-white/5 backdrop-blur-sm">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-semibold shadow-lg">
            U1
          </div>
          <div className="ml-3">
            <h2 className="text-white font-medium text-sm">Design Friend 1</h2>
            <p className="text-green-400 text-xs font-medium">Online</p>
          </div>
        </div>
        <div className="flex space-x-4">
          <button className="text-gray-400 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </button>
          <button className="text-gray-400 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto w-full p-4 sm:p-6 scrollbar-hide flex flex-col justify-end">
        <MessageList />
      </div>

      {/* Input */}
      <div className="p-4 bg-white/5 backdrop-blur-md border-t border-white/10 w-full">
        <ChatInput input={input} setInput={setInput} />
      </div>
    </section>
  )
}