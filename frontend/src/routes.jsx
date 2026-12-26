import { createBrowserRouter } from "react-router";

// Pages
import ProductDetailsPage from "./components/pages/ProductDetailsPage/ProductDetailsPage.jsx";
import ProductListPage from "./components/pages/ProductListPage/ProductListPage.jsx";
import HomePage from "./components/pages/HomePage/HomePage.jsx";

// Layouts
import Layout from "./components/layout/Layout/Layout.jsx";

// Contexts...

const router = createBrowserRouter(
  [
    {
      path: "/home",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <HomePage />
        }
      ]
    },
    {
      path: "/products/:productSlug",
      element: <Layout pageTitle="Detalhes de produto"/>,
      children: [
        {
          index: true,
          element: <ProductDetailsPage />,
        },
      ],
    },
    {
      path: "/collections/:collectionSlug",
      element: <Layout pageTitle="Produtos"/>,
      children: [
        {
          index: true,
          element: <ProductListPage />,
        },
      ],
    },
  ],
  {
    basename: "/app",
  },
);

export default router;
