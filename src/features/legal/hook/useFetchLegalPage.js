import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { fetchLegalPage } from "../api/fetchLegalPage";

const useFetchLegalPage = (slug) => {
  const { lang } = useParams();

  return useQuery({
    queryKey: ["legal", slug, lang],
    queryFn: () => fetchLegalPage(slug, lang),
  });
};

export default useFetchLegalPage;
