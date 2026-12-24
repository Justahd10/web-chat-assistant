import AiChatFooter from "./AiChatFooter.jsx";
import AiChatHeader from "./AiChatHeader.jsx";
import AiChatMessages from "./AiChatMessages.jsx";
import { useAiChat } from "../../../contexts/AiChatContext.jsx";
import "./AiChat.css";

function AiChatRoot({ children }) {
    const { isExpanded } = useAiChat();
    const className = `ai-chat-container ai-chat-container--${
        isExpanded ? "extended" : "collapsed"
    }`;

    return (
        <article className={className}>
            {children}
        </article>
    )
}

export default {
    Root: AiChatRoot,
    Header: AiChatHeader,
    Messages: AiChatMessages,
    Footer: AiChatFooter
}