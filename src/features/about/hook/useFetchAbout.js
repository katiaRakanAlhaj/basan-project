import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { fetchAbout } from "../api/fetchAbout";

const useFetchAbout = () => {
  const { lang } = useParams();

  return useQuery({
    queryKey: ["about", lang],
    queryFn: () => fetchAbout(lang),
  });
};

export default useFetchAbout;
