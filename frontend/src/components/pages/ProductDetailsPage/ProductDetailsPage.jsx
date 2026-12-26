import { JsonView } from "@uiw/react-json-view";
import { useParams } from "react-router";
import { useProducts } from "../../../services/http";
import "./ProductDetailsPage.css"

export default function ProductDetailsPage() {
  let params = useParams();
  const { data } = useProducts("details", params.productSlug);

  return (
    <main className="product-details-page">
      { data && <JsonView value={data} /> }
    </main>
  )    
};