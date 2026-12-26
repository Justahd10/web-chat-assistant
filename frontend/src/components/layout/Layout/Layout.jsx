import NavBar from "../NavBar/NavBar.jsx";
import Footer from "../Footer/Footer.jsx";
import AiChat from "../AiChat/AiChat.jsx";
import AiChatWidget from "../AiChat/AiChatWidget.jsx";
import { Outlet } from "react-router";
import { useAiChat } from "../../../contexts/AiChatContext.jsx";
import useAiNavigation from "../../../hooks/useAiNavigation.js";
import "./Layout.css";

/** @param {{ pageTitle: string }} */
export default function Layout({ pageTitle }) {
  const { isVisible } = useAiChat();
  useAiNavigation();

  return (
    <div className="layout">
      <NavBar></NavBar>
      <div className="layout-content">
        <h1>{pageTitle}</h1>
        <Outlet />
      </div>
      <AiChatWidget />

      {isVisible && (
        <AiChat.Root>
          <AiChat.Header label="Assistente da loja" />
          <AiChat.Messages />
          <AiChat.Footer />
        </AiChat.Root>
      )}
      <Footer></Footer>
    </div>
  );
}
