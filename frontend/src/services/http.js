import { useMutation, useQuery } from "@tanstack/react-query";

export function useAgentMsg() {
  const mutation = useMutation({
    mutationKey: ["agents", "message"],
    mutationFn: async ({ message }) => {
      const response = await fetch(import.meta.env.VITE_N8N_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          userMessage: message
        })
      });
      
      return helpResData(response);
    },
  });

  return mutation;
}

/** @param {string} slug  */
export function useGetCollection(slug) {
  const query = useQuery({
    queryKey: ["collections", slug],
    queryFn: async () => {
      const url = `http://localhost:3000/products?identify.collection.slug=${slug}`;
      const response = await fetch(url);

      return helpResData(response);
    }
  });

  return query;
}

/** @param {string} slug  */
export function useGetProduct(slug) {
  const query = useQuery({
    queryKey: ["products", slug],
    queryFn: async () => {
      const url = `http://localhost:3000/products?identify.slug=${slug}`;
      const response = await fetch(url);

      return helpResData(response);
    }
  });

  return query;
}

/** @param {Response} res */
async function helpResData(res) {
  const data = await res.json();

  return data;
}