import useFetchHome from "../features/hook/useFetchHome";
import { PageLoader, PageError } from "../components/ui/PageState";
import HeroSection from "../features/components/HeroSection";
import PartnerBanner from "../features/components/PartnerBanner";
import Features from "../features/components/Features";
import ExpandMarket from "../features/components/ExpandMarket";
import LegalCertainty from "../features/components/LegalCertainty";
import OurCompanies from "../features/components/OurCompanies";
import WhySaudi from "../features/components/WhySaudi";
import CtaSection from "../features/components/CtaSection";

const Home = () => {
  const { data, isLoading, isError } = useFetchHome();

  if (isLoading) return <PageLoader />;
  if (isError || !data) return <PageError />;

  return (
    <div>
      <HeroSection data={data.hero} />
      <PartnerBanner data={data.partnerBanner} />
      <Features data={data.features} />
      <ExpandMarket data={data.expandMarket} />
      <LegalCertainty data={data.legalPartner} />
      <OurCompanies data={data.companies} />
      <WhySaudi data={data.whySaudi} />
      <CtaSection data={data.cta} button={{ labelKey: "buttons.talkToOurTeam", to: "contact" }} />
    </div>
  );
};

export default Home;
