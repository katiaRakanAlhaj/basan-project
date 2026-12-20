import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { fetchInsights } from "../api/fetchInsights";

const useFetchInsights = () => {
  const { lang } = useParams();

  return useQuery({
    queryKey: ["insights", lang],
    queryFn: () => fetchInsights(lang),
  });
};

export default useFetchInsights;
