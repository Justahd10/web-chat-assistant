import { RouterProvider } from "react-router";
import QueryProvider from "./contexts/QueryClient.jsx";
import router from './routes.jsx';
import "./styles/global.css";

export default function App() {

  return (
    <QueryProvider>
      <RouterProvider router={router} />
    </QueryProvider>
  )
}
