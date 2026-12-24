import { Lottie } from "lottie-react";
import animation from "../../../assets/chat-loading.json"

export default function AiChatLoading() {
  return (
    <Lottie
      src={animation}
      loop
      autoplay
      style={{
        width: "fit-content",
        height: "fit-content",
        flex: "0 0 100px"
      }}
    />
  );
}