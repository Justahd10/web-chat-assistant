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
export default function AiChatMessage({ type, content, time }) {
  const containerStyle = type === "usr" ? "usr-msg" : "ai-msg";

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
      <span className="ai-chat-msg-time">{time}</span>
    </div>
  );
};
