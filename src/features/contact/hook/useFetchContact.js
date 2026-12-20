import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { fetchContact } from "../api/fetchContact";

const useFetchContact = () => {
  const { lang } = useParams();

  return useQuery({
    queryKey: ["contact", lang],
    queryFn: () => fetchContact(lang),
  });
};

export default useFetchContact;
