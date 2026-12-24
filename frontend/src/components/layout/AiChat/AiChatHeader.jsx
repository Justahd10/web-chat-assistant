import AiChatCloseButton from "./AiChatCloseButton.jsx";
import AiChatExpandButton from "./AiChatExpandButton.jsx";

/** @param {{ label: string }} props */
export default function AiChatHeader({ label }) {
  return (
    <div className="ai-chat-header">
      {label && <p>{label}</p>}
      <div>
        <AiChatCloseButton />
        <AiChatExpandButton />
      </div>
    </div>
  );
}
