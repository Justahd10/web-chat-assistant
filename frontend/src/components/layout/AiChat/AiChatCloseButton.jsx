import Button from "../../common/Button/Button.jsx";
import Icon from "../../common/Icon/Icon.jsx";
import { useAiChat } from "../../../contexts/AiChatContext.jsx";

export default function AiChatCloseButton() {
  const { setChatVisibility } = useAiChat();

  return (
    <Button
      type="button"
      variant="secondary"
      onClick={() => setChatVisibility(false)}
      aria-label="Fechar chat"
      title="Fechar chat"
    >
      <Icon 
        name="chatClose"
        style={{ width: "24px" }} 
      />
    </Button>
  );
}
