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

  if (url && validateURL(url)) {
    const navigate = useNavigate();
    navigate(url);
  }
}

/** 
 * @param {string} url
 * @returns {boolean}
 */
function validateURL(url) {
  for (const pattern of urlPatterns) {
    if (pattern.test({ pathname: url })) return true
  };

  return false
}