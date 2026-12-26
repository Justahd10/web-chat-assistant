import { useMutation, useQuery } from "@tanstack/react-query";
console.log(import.meta.env.VITE_N8N_ENDPOINT)
/**
 * @param {(data: { output: { message: string } }) => void} onSuccess
 */
export function useAgentMsg(onSuccess) {
  return useMutation({
    mutationKey: ["agents", "message"],
    mutationFn: async ({ message, sessionId }) => {
      const response = await fetch(import.meta.env.VITE_N8N_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          userMessage: message,
          sessionId
        })
      });
      
      return await response.json();
    },
    onSuccess: (data) => onSuccess(data)
  });
}

/**
 * @param {"collection" | "details"} key 
 * @param {string} slug 
 */
export function useProducts(key, slug) {
  const urls = {
    collection: ".collection.slug=",
    details: ".slug="
  };
  let url = "http://localhost:3000/products?identify";
  url = url + urls[key] + slug;

  return useQuery({
    queryKey: [key, slug],
    queryFn: async () => {
      const response = await fetch(url);

      return await response.json();
    }
  });
}