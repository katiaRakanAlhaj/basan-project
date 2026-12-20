import useFetchLegalPartner from "../features/legalPartner/hook/useFetchLegalPartner";
import PageHeader from "../components/ui/PageHeader";
import { PageLoader, PageError } from "../components/ui/PageState";
import PartnerAbout from "../features/legalPartner/components/PartnerAbout";
import PartnershipCoverage from "../features/legalPartner/components/PartnershipCoverage";

const LegalPartner = () => {
  const { data, isLoading, isError } = useFetchLegalPartner();

  if (isLoading) return <PageLoader />;
  if (isError || !data) return <PageError />;

  return (
    <div>
      <PageHeader data={data.header} />
      <PartnerAbout data={data.about} />
      <PartnershipCoverage data={data.coverage} />
    </div>
  );
};

export default LegalPartner;
