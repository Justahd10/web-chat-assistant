import Button from "../../common/Button/Button.jsx";
import Icon from "../../common/Icon/Icon.jsx";
import { useAiChat } from "../../../contexts/AiChatContext.jsx";
import "./AiChat.css";

const iconStyle = { width: "40px", fill: "var(--color-gold-500)" };

export default function AiChatWidget() {
  const { toggleChatVisibility } = useAiChat();

  return (
    <div className="ai-chat-widget-container">
      <Button
        type="button"
        variant="secondary"
        className="ai-chat-widget"
        onClick={() => toggleChatVisibility(true)}
        aria-label="Abrir chat de IA"
        title="Abrir chat de IA"
      >
        <Icon name="ihsLogo" style={iconStyle} />
      </Button>
      <span>Assistente da loja</span>
    </div>
  );
}
