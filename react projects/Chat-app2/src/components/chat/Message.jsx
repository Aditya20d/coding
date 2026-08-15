export default function MessageBox({ msg }) {
  const isMe = msg.sender === "me";

  return (
    <div className={`flex w-full animate-fade-in-up ${isMe ? "justify-end" : "justify-start"}`}>
      <div className="flex flex-col space-y-1 max-w-[75%]">
        <div 
          className={`px-5 py-3 shadow-lg text-sm rounded-2xl relative ${
            isMe 
              ? "bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-br-sm" 
              : "bg-white/10 backdrop-blur-md text-white rounded-bl-sm border border-white/10"
          }`}
        >
          {msg.messageText}
        </div>
        <span className={`text-[10px] text-gray-400 ${isMe ? "text-right" : "text-left"}`}>
          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </div>
  )
}