import { AiChatProvider } from "./contexts/AiChatContext.jsx";
import QueryProvider from "./contexts/QueryClient.jsx";
import { RouterProvider } from "react-router";
import router from './routes.jsx';
import "./styles/global.css";
import "./styles/tokens.css";

export default function App() {
  return (
    <QueryProvider>
      <AiChatProvider>
        <RouterProvider router={router} />
      </AiChatProvider>
    </QueryProvider>
  );
}
