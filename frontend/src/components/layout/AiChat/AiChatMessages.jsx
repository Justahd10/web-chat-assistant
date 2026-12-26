import AiChatMessage from "./AiChatMessage.jsx";
import AiChatLoading from "./AiChatLoading.jsx";
import { useAiChat } from "../../../contexts/AiChatContext.jsx";
import { useEffect, useRef } from "react";
import "./AiChat.css";

export default function AiChatMessages() {
  const {
    chatMsgs,
    AiRequest: {
      isPending,
      isError
    }
  } = useAiChat();
  const chatRef = useRef(null);

  useEffect(() => {
    chatRef.current.scrollTop = chatRef.current.scrollHeight
  }, [chatMsgs]);

  return (
    <div className="ai-chat-messages" ref={chatRef}>
      {chatMsgs.map((msg, index) => (
        <AiChatMessage
          key={`${msg.type}-${index}`}
          {...msg}
        />
      ))}
      {isPending && <AiChatLoading />}
      {isError && (<span role="alert">
        Erro ao obter resposta. Tente novamente.
      </span>)}
    </div>
  );
}
