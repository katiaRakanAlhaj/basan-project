import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { fetchMarketEntry } from "../api/fetchMarketEntry";

const useFetchMarketEntry = () => {
  const { lang } = useParams();

  return useQuery({
    queryKey: ["market-entry", lang],
    queryFn: () => fetchMarketEntry(lang),
  });
};

export default useFetchMarketEntry;
