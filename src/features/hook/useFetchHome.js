import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { fetchHome } from "../api/fecthHome";

const useFetchHome = () => {
  const { lang } = useParams();

  return useQuery({
    queryKey: ["home", lang],
    queryFn: () => fetchHome(lang),
  });
};

export default useFetchHome;
