import { useQuery } from "@tanstack/react-query";
import request, { handleReqResult } from "../index.js";

export function useGetMessages() {
  return useQuery({
    queryKey: ["messages"],
    queryFn: async () => {
      const result = await request({
        method: "GET",
        service: "resource",
        url: "/messages",
        details: {
          reqProps: {},
          qParams: {}
        }
      });

      return handleReqResult(result).data;
    }
  });
}