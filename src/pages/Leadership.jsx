import useFetchLeadership from "../features/leadership/hook/useFetchLeadership";
import PageHeader from "../components/ui/PageHeader";
import { PageLoader, PageError } from "../components/ui/PageState";
import LeadersList from "../features/leadership/components/LeadersList";
import ScrollToTop from "../components/scrollToTop/ScrollToTop";

const Leadership = () => {
  const { data, isLoading, isError } = useFetchLeadership();

  if (isLoading) return <PageLoader />;
  if (isError || !data) return <PageError />;

  return (
    <div>
      <ScrollToTop />
      <PageHeader data={data.header} />
      <LeadersList people={data.people} />
    </div>
  );
};

export default Leadership;
