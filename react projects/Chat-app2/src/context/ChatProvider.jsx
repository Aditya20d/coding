import { ChatContext } from "./ChatContext";
import { useState } from "react";
import { generateReply } from "../utils/FakeReplyGenerator";


export const ChatProvider = ({children}) => {
  const [messages ,setMessages] = useState([]);

  function sendMessage(text){

    const messageDetails = {
      id : Date.now(),
      sender : "me",
      messageText : text,
      timeStamp : new Date()
    }

    setMessages((prev) => [...prev,messageDetails])
  }


  return(
    <>
    <ChatContext.Provider value = {{messages , sendMessage}}>
      {children}
    </ChatContext.Provider>
    </>
  )
}