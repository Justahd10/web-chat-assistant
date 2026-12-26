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
  const mutation = useAgentMsg();
  const appendUsrMessage = (msgData) =>
    appendUsrMsg(msgData, dispatch, mutation);

  useEffect(() => {
    handleMutationResult(mutation, dispatch);
  }, [mutation.data]);

  /** @param {boolean} isVisible */
  function toggleChatVisibility(isVisible) {
    setChatVisible(isVisible);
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
        appendUsrMessage,
        toggleChatVisibility,
        toggleChatExpanded,
        AiRequest: {
          isPending: mutation?.isPending,
          isError: mutation?.isError,
          data: mutation?.data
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

/** @param {boolean} isVisible  */
function setChatVisible(isVisible) {
  let sessionData = getChatSessionData();

  sessionData = {
    ...sessionData,
    isVisible: isVisible
  };

  helpSessionData(sessionData);
}

function updateMsgs(msgData) {
  let sessionData = getChatSessionData();

  sessionData = {
    ...sessionData,
    msgs: [...sessionData.msgs, msgData],
  };

  helpSessionData(sessionData);
}

/** @returns {ChatState} */
function getChatSessionData() {
  let sessionData = sessionStorage.getItem("aiChat");

  if (sessionData) return JSON.parse(sessionData);
  
  sessionData = {
    msgs: [],
    isVisible: false,
    isExpanded: false,
  };

  helpSessionData(sessionData);
}

/** @param {ChatState} obj */
function helpSessionData(obj) {
  sessionStorage.setItem("aiChat", JSON.stringify(obj));

  return obj;
}

function appendUsrMsg(msgData, dispatch, mutation) {
  msgData.time = createMsgTime();
  updateMsgs(msgData);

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
      content: mutation.data.output.message,
      time: msgTime,
    };

    updateMsgs(aiMsgData);
    dispatch({ type: "AI_MESSAGE", payload: aiMsgData });
  }
}

export function useAiChat() {
  const context = useContext(AiChatContext);

  if (!context)
    throw new Error("Canot use context without a provider: AiChatContext");

  return context;
}
