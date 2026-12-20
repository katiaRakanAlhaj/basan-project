import useFetchMarketEntry from "../features/marketEntry/hook/useFetchMarketEntry";
import PageHeader from "../components/ui/PageHeader";
import { PageLoader, PageError } from "../components/ui/PageState";
import MarketEntryIntro from "../features/marketEntry/components/MarketEntryIntro";
import ServicesGrid from "../features/marketEntry/components/ServicesGrid";
import LegalWork from "../features/marketEntry/components/LegalWork";
import Pathway from "../features/marketEntry/components/Pathway";
import PartnershipModels from "../features/marketEntry/components/PartnershipModels";
import TrustedBy from "../features/marketEntry/components/TrustedBy";
import CtaSection from "../features/components/CtaSection"; // same CTA block as Home

const MarketEntry = () => {
  const { data, isLoading, isError } = useFetchMarketEntry();

  if (isLoading) return <PageLoader />;
  if (isError || !data) return <PageError />;

  return (
    <div>
      <PageHeader data={data.header} />
      <MarketEntryIntro data={data.intro} />
      <ServicesGrid data={data.services} />
      <LegalWork data={data.legalWork} />
      <Pathway data={data.pathway} />
      <PartnershipModels data={data.partnershipModels} />
      <TrustedBy data={data.trustedBy} />
      <CtaSection data={data.cta} button={{ labelKey: "buttons.bookIntroductoryCall", to: "contact" }} />
    </div>
  );
};

export default MarketEntry;
