import useFetchHome from "../features/home/hook/useFetchHome";
import { PageLoader, PageError } from "../components/ui/PageState";
import HeroSection from "../features/home/components/HeroSection";
import PartnerBanner from "../features/home/components/PartnerBanner";
import Features from "../features/home/components/Features";
import ExpandMarket from "../features/home/components/ExpandMarket";
import LegalCertainty from "../features/home/components/LegalCertainty";
import OurCompanies from "../features/home/components/OurCompanies";
import WhySaudi from "../features/home/components/WhySaudi";
import CtaSection from "../components/ui/CtaSection";
import ScrollToTop from "../components/scrollToTop/ScrollToTop";

const Home = () => {
  const { data, isLoading, isError } = useFetchHome();

  if (isLoading) return <PageLoader />;
  if (isError || !data) return <PageError />;

  return (
    <div>
      <ScrollToTop/>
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
