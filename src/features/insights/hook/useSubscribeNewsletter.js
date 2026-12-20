import { useMutation } from "@tanstack/react-query";
import { subscribeNewsletter } from "../api/subscribeNewsletter";

const useSubscribeNewsletter = () =>
  useMutation({
    mutationFn: subscribeNewsletter,
  });

export default useSubscribeNewsletter;
