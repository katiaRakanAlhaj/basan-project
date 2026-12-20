import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { fetchOurCompanies } from "../api/fetchOurCompanies";

const useFetchOurCompanies = () => {
  const { lang } = useParams();

  return useQuery({
    queryKey: ["our-companies", lang],
    queryFn: () => fetchOurCompanies(lang),
  });
};

export default useFetchOurCompanies;
