import { createContext, useContext, useEffect, useReducer } from "react";
import { useAgentMsg } from "../services/http.js";

/**
 * @typedef {object} ChatState
 * @property {boolean} isVisible
 * @property {boolean} isExpanded
 * @property {import("../components/layout/AiChat/AiChatMessage.jsx").AiChatMsgProps} msgs
 */

const AiChatContext = createContext(null);

export const AiChatProvider = ({ children }) => {
  const [chat, dispatch] = useReducer(aiChatReducer, null, getChatSessionData);
  const mutation = useAgentMsg(setAiMsg);

  // on mutation successful
  /** @param {{ output: { message: string } }} data */
  function setAiMsg(data) {
    const msgTime = createMsgTime();
    const aiMsgData = {
      type: "ai",
      content: data.output.message,
      time: msgTime,
    };

    dispatch({ type: "CHAT_MESSAGE", payload: aiMsgData });
  }

  useEffect(() => {
    let sessionData = getChatSessionData();

    sessionData = {
      ...sessionData,
      ...chat
    };

    sessionStorage.setItem("aiChat", JSON.stringify(sessionData));

  }, [chat]);

  function appendUsrMsg(msgData) {
    msgData.time = createMsgTime();
    dispatch({ type: "CHAT_MESSAGE", payload: msgData });
    mutation.mutate({
      message: msgData.content,
      sessionId: chat.sessionId
    });
  };

  /** @param {boolean} isVisible */
  function toggleChatVisibility(isVisible) {
    dispatch({ type: "SET_VISIBILITY", payload: isVisible });
  };

  /** @param {boolean} isExpanded  */
  function toggleChatExpanded(isExpanded) {
    dispatch({ type: "SET_EXPANDED", payload: isExpanded });
  };

  return (
    <AiChatContext.Provider
      value={{
        chatMsgs: chat.msgs,
        isVisible: chat.isVisible,
        isExpanded: chat.isExpanded,
        appendUsrMsg,
        toggleChatVisibility,
        toggleChatExpanded,
        AiRequest: mutation,
      }}
    >
      {children}
    </AiChatContext.Provider>
  );
};

function aiChatReducer(state, action) {
  switch (action.type) {
    case "CHAT_MESSAGE":
      return { ...state, msgs: [...state.msgs, action.payload] };
    case "SET_VISIBILITY":
      return { ...state, isVisible: action.payload };
    case "SET_EXPANDED":
      return { ...state, isExpanded: action.payload };
    default:
      return state;
  }
}

function createMsgTime() {
  return new Date().toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** @returns {ChatState} */
function getChatSessionData() {
  let sessionData = sessionStorage.getItem("aiChat");

  if (sessionData) return JSON.parse(sessionData);

  sessionData = {
    msgs: [],
    isVisible: false,
    isExpanded: false,
    sessionId: crypto.randomUUID()
  };

  return sessionData;
}

export function useAiChat() {
  const context = useContext(AiChatContext);

  if (!context)
    throw new Error("Canot use context without a provider: AiChatContext");

  return context;
}
