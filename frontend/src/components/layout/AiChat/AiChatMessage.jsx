import Markdown from "react-markdown"
import "./AiChat.css";

/**
 * @typedef {object} AiChatMsgProps
 * @property {"ai" | "usr"} type
 * @property {string} content
 * @property {string} time
 */

/**
 * @param {AiChatMsgProps} props
 */
const AiChatMessage = ({ type, content, msgTime }) => {
  const containerStyle = resolveMsgStyles(type);

  return (
    <div className={containerStyle}>
      <span className="ai-chat-msg-text">
        {type === "ai" ? (
          <Markdown>
            {content}
          </Markdown>
        ) : (
          content
        )}
      </span>
      <span className="ai-chat-msg-time">{msgTime}</span>
    </div>
  );
};

/**
 * @param {string} msgType
 */
function resolveMsgStyles(msgType) {
  if (msgType === "usr") {
    return "usr-msg";
  }

  return "ai-msg";
}

export default AiChatMessage;
