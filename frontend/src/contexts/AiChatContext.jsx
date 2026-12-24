import { createContext, useContext, useEffect, useReducer } from "react";
import { useAgentMsg } from "../services/http-client/services/agents.js";

const AiChatContext = createContext(null);

/**
 * @typedef {object} ChatState
 * @property {boolean} isVisible
 * @property {boolean} isExpanded
 * @property {import("../components/layout/AiChat/AiChatMessage.jsx").AiChatMsgProps} msgs
 */

/** @type {ChatState} */
const initialChatState = {
  isVisible: false,
  isExpanded: false,
  msgs: getChatSessionMsgs(),
};

export const AiChatProvider = ({ children }) => {
  const [chat, dispatch] = useReducer(aiChatReducer, initialChatState);
  const mutation = useAgentMsg();
  const appendUsrMessage = (msgData) =>
    appendUsrMsg(msgData, dispatch, mutation);

  useEffect(() => {
    handleMutationResult(mutation, dispatch);
  }, [mutation.data]);

  return (
    <AiChatContext.Provider
      value={{
        chatMsgs: chat.msgs,
        isVisible: chat.isVisible,
        isExpanded: chat.isExpanded,
        appendUsrMessage,
        setChatVisibility: (isVisible) =>
          dispatch({ type: "SET_VISIBILITY", payload: isVisible }),
        setChatExpanded: (isExpanded) =>
          dispatch({ type: "SET_EXPANDED", payload: isExpanded }),
        AiRequest: {
          isPending: mutation?.isPending,
          isError: mutation?.isError,
        },
      }}
    >
      {children}
    </AiChatContext.Provider>
  );
};

function aiChatReducer(state, action) {
  switch (action.type) {
    case "USER_MESSAGE":
    case "AI_MESSAGE":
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
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;

  return new Date().toLocaleTimeString("pt-BR", {
    timeZone: tz,
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getChatSessionData() {
  let sessionData = sessionStorage.getItem("aiChat");

  if (sessionData) return JSON.parse(sessionData);

  return sessionData;
}

function updateMsgsSession(msgData) {
  let sessionData = getChatSessionData();

  sessionData = JSON.stringify({
    ...sessionData,
    msgs: [...sessionData.msgs, msgData],
  });

  sessionStorage.setItem("aiChat", sessionData);

  return JSON.parse(sessionData);
}

function getChatSessionMsgs() {
  const sessionData = getChatSessionData();

  if (!sessionData) {
    const chatData = JSON.stringify({
      msgs: [],
    });

    sessionStorage.setItem("aiChat", chatData);

    return [];
  }

  return sessionData.msgs;
}

function appendUsrMsg(msgData, dispatch, mutation) {
  msgData.time = createMsgTime();
  updateMsgsSession(msgData);

  dispatch({ type: "USER_MESSAGE", payload: msgData });
  mutation.mutate({
    message: msgData.content,
  });
}

function handleMutationResult(mutation, dispatch) {
  if (mutation.data) {
    const msgTime = createMsgTime();
    const aiMsgData = {
      type: "ai",
      content: mutation.data.responseMessage,
      time: msgTime,
    };

    updateMsgsSession(aiMsgData);
    dispatch({ type: "AI_MESSAGE", payload: aiMsgData });
  }
}

export function useAiChat() {
  const context = useContext(AiChatContext);

  if (!context)
    throw new Error("Canot use context without a provider: AiChatContext");

  return context;
}
