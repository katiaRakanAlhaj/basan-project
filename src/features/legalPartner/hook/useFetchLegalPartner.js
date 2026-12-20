import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { fetchLegalPartner } from "../api/fetchLegalPartner";

const useFetchLegalPartner = () => {
  const { lang } = useParams();

  return useQuery({
    queryKey: ["legal-partner", lang],
    queryFn: () => fetchLegalPartner(lang),
  });
};

export default useFetchLegalPartner;
