import useFetchOurCompanies from "../features/ourCompanies/hook/useFetchOurCompanies";
import PageHeader from "../components/ui/PageHeader";
import IntroText from "../components/ui/IntroText";
import CtaSection from "../components/ui/CtaSection";
import { PageLoader, PageError } from "../components/ui/PageState";
import CompaniesDirectory from "../features/ourCompanies/components/CompaniesDirectory";

const OurCompanies = () => {
  const { data, isLoading, isError } = useFetchOurCompanies();

  if (isLoading) return <PageLoader />;
  if (isError || !data) return <PageError />;

  return (
    <div>
      <PageHeader data={data.header} />
      <IntroText data={data.intro} className="pb-10 pt-14 lg:pt-16" />
      <CompaniesDirectory sectors={data.sectors} companies={data.companies} />
      <CtaSection data={data.cta} button={{ labelKey: "buttons.talkToOurTeam", to: "contact" }} />
    </div>
  );
};

export default OurCompanies;
