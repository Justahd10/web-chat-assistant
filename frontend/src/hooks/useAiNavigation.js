import { useEffect } from "react";
import { useNavigate } from "react-router";
import { useAiChat } from "../contexts/AiChatContext";

const urlPatterns = [
  new URLPattern({
    pathname: "/collections/:slug"
  }),
  new URLPattern({
    pathname: "/products/:slug"
  })
]

/**
 * @returns {void}
 */
export default function useAiNavigation() {
  const { AiRequest: { data } } = useAiChat();
  const url = data?.output?.navigation
  const navigate = useNavigate();

  useEffect(() => {
    if (url && validateURL(url)) navigate(url);
  }, [data]);
}

/** 
 * @param {string} url
 * @returns {boolean}
 */
function validateURL(url) {
  return urlPatterns.some(pattern => 
    pattern.test({ pathname: url })
  )
}