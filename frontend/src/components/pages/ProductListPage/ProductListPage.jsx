import { JsonView } from "@uiw/react-json-view";
import { useParams } from "react-router";
import { useGetCollection } from "../../../services/http";
import "./ProductListPage.css"

export default function ProductListPage() {
  let params = useParams();
  const { data } = useGetCollection(params.collectionSlug);

  return (
    <main className="product-list-page">
      { data && <JsonView value={data} /> }
    </main>
  )
}