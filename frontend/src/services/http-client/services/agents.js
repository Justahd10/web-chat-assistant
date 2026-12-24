import { useMutation } from "@tanstack/react-query";
import request, { handleReqResult } from "../index.js";

export function useAgentMsg() {
  const mutation = useMutation({
    mutationKey: ["agents", "message"],
    mutationFn: async ({ message }) => {
      const result = await request({
        method: "POST",
        service: "resource",
        url: "/agents/message",
        details: {
          reqProps: {
            body: {
              usrMessage: message,
            },
          },
          qParams: {},
        },
      });

      return handleReqResult(result).data;
    },
  });

  return mutation;
}
