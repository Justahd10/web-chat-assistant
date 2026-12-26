import Button from "../../common/Button/Button.jsx";
import Icon from "../../common/Icon/Icon.jsx";
import { useAiChat } from "../../../contexts/AiChatContext.jsx";

export default function AiChatExpandButton() {
  const { isExpanded, toggleChatExpanded } = useAiChat();
  const iconName = isExpanded ? "chatCollapse" : "chatExpand";
  const label = isExpanded ? "Recolher chat" : "Expandir chat";

  return (
    <Button
      type="button"
      variant="secondary"
      onClick={() => toggleChatExpanded(!isExpanded)}
      aria-label={label}
      aria-expanded={isExpanded}
      title={label}
    >
      <Icon
        name={iconName}
        style={{ width: "24px" }}
      />
    </Button>
  );
}
