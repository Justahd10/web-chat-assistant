import { createBrowserRouter } from "react-router";

// Pages...
import Page from "./components/pages/Page/Page";

// Contexts...

const router = createBrowserRouter(
  [
    {
      path: "/home",
      element: <Page />
    }
  ],
  {
    basename: "/app",
  },
);

export default router;