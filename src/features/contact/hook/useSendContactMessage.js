import { useMutation } from "@tanstack/react-query";
import { sendContactMessage } from "../api/sendContactMessage";

const useSendContactMessage = () =>
  useMutation({
    mutationFn: sendContactMessage,
  });

export default useSendContactMessage;
