import MessageBox from "./Message";
import { useContext } from "react";
import { ChatContext } from "../../context/ChatContext";

export function MessageList() {
  const { messages } = useContext(ChatContext);

  return (
    <div className="flex flex-col space-y-6 w-full">
      {/* Some dummy previous messages just for layout demonstration */}
      <div className="text-center my-4">
        <span className="bg-black/30 text-gray-400 text-xs px-3 py-1 rounded-full">Today</span>
      </div>
      {messages.map((msg) => (<MessageBox key={msg.id} msg={msg}></MessageBox>))}
    </div>
  )
}
