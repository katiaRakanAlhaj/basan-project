import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { fetchSectors } from "../api/fetchSectors";

const useFetchSectors = () => {
  const { lang } = useParams();

  return useQuery({
    queryKey: ["sectors", lang],
    queryFn: () => fetchSectors(lang),
  });
};

export default useFetchSectors;
