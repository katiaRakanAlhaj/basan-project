import useFetchInsights from "../features/insights/hook/useFetchInsights";
import PageHeader from "../components/ui/PageHeader";
import Container from "../components/ui/Container";
import { PageLoader, PageError } from "../components/ui/PageState";
import InsightsFeed from "../features/insights/components/InsightsFeed";
import NewsletterBox from "../features/insights/components/NewsletterBox";
import ScrollToTop from "../components/scrollToTop/ScrollToTop";

const Insights = () => {
  const { data, isLoading, isError } = useFetchInsights();

  if (isLoading) return <PageLoader />;
  if (isError || !data) return <PageError />;

  return (
    <div>
      <ScrollToTop />
      <PageHeader data={data.header} />
      <section className="py-12 lg:py-14">
        <Container className="space-y-14">
          <InsightsFeed
            categories={data.categories}
            articles={data.articles}
            emptyMessage={data.emptyMessage}
          />
          <NewsletterBox data={data.newsletter} />
        </Container>
      </section>
    </div>
  );
};

export default Insights;
