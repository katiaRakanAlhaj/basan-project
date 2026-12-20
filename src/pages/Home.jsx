import useFetchHome from "../features/hook/useFetchHome";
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

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="size-10 animate-spin rounded-full border-4 border-line border-t-teal" />
      </div>
    );
  }

  if (isError || !data) {
    return <p className="py-32 text-center text-ink">Something went wrong. Please try again.</p>;
  }

  return (
    <div>
      <HeroSection data={data.hero} />
      <PartnerBanner data={data.partnerBanner} />
      <Features data={data.features} />
      <ExpandMarket data={data.expandMarket} />
      <LegalCertainty data={data.legalPartner} />
      <OurCompanies data={data.companies} />
      <WhySaudi data={data.whySaudi} />
      <CtaSection data={data.cta} />
    </div>
  );
};

export default Home;
