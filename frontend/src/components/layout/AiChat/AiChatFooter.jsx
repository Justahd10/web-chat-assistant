import Button from "../../common/Button/Button.jsx";
import Icon from "../../common/Icon/Icon.jsx";
import TextArea from "../../common/TextArea/TextArea.jsx";
import { useState } from "react";
import { useAiChat } from "../../../contexts/AiChatContext.jsx";
import "./AiChat.css";

export default function AiChatFooter() {
  const [userMsg, setUserMsg] = useState("");
  const {
    AiRequest: { isPending }, 
    appendUsrMessage
  } = useAiChat();

  const canSent = userMsg.length > 0 && !isPending;

  function handleSubmit() {
    if (userMsg?.length > 0) {
      appendUsrMessage({ type: "usr", content: userMsg });
      setUserMsg("");
    }
  };

  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey && canSent) {
      event.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="ai-chat-footer">
      <TextArea
        name="userMsg"
        value={userMsg ?? ""}
        onChange={(event) => setUserMsg(event.target.value)}
        onKeyDown={handleKeyDown}
        disabled={isPending}
      />
      <Button
        type="button"
        variant="primary"
        onClick={handleSubmit}
        disabled={!canSent}
      >
        <Icon 
          name="chatSend"
        />
      </Button>
    </div>
  );
}
