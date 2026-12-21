import useFetchLegalPage from "../features/legal/hook/useFetchLegalPage";
import { PageLoader, PageError } from "../components/ui/PageState";
import LegalContent from "../features/legal/components/LegalContent";
import ScrollToTop from "../components/scrollToTop/ScrollToTop";

/** One page component for every legal page; `slug` picks which one (see router). */
const LegalPage = ({ slug }) => {
  const { data, isLoading, isError } = useFetchLegalPage(slug);

  if (isLoading) return <PageLoader />;
  if (isError || !data) return <PageError />;

  return (
    <div>
      <ScrollToTop />
      <LegalContent {...data} />
    </div>
  );
};

export default LegalPage;
