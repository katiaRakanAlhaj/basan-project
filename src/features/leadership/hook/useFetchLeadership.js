import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { fetchLeadership } from "../api/fetchLeadership";

const useFetchLeadership = () => {
  const { lang } = useParams();

  return useQuery({
    queryKey: ["leadership", lang],
    queryFn: () => fetchLeadership(lang),
  });
};

export default useFetchLeadership;
