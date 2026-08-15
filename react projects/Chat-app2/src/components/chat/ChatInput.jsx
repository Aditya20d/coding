import { useContext } from "react";
import { ChatContext} from "../../context/ChatContext";

export default function ChatInput({ input, setInput }) {
  const {sendMessage} = useContext(ChatContext);

  function handleSend(e){
    e.preventDefault();
    if(input.trim()==="") return
    sendMessage(input);
    setInput("");
  }

  return (
    <form onSubmit={handleSend} className="w-full flex justify-center">
      <div className="w-full max-w-4xl flex items-center bg-black/30 backdrop-blur-lg border border-white/10 rounded-full px-2 py-2 shadow-inner focus-within:ring-2 focus-within:ring-indigo-500/50 transition-all">
        <button type="button" className="p-2 text-gray-400 hover:text-white transition-colors rounded-full hover:bg-white/10 ml-1">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </button>
        <button type="button" className="p-2 text-gray-400 hover:text-white transition-colors rounded-full hover:bg-white/10">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
          </svg>
        </button>
        
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Message @Design Friend 1..."
          className="flex-1 bg-transparent outline-none px-4 text-white placeholder-gray-500"
        />

        <button 
          type="submit" 
          disabled={!input.trim()}
          className={`p-2 rounded-full transition-all duration-300 ml-2 ${
            input.trim() 
              ? "bg-indigo-500 text-white shadow-[0_0_15px_rgba(99,102,241,0.5)] hover:bg-indigo-400" 
              : "bg-white/10 text-gray-500"
          }`}
        >
          <svg className="w-5 h-5 translate-x-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
          </svg>
        </button>
      </div>
    </form>
  );
}