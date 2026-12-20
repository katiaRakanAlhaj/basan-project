import useFetchSectors from "../features/sectors/hook/useFetchSectors";
import PageHeader from "../components/ui/PageHeader";
import { PageLoader, PageError } from "../components/ui/PageState";
import SectorsList from "../features/sectors/components/SectorsList";

const Sectors = () => {
  const { data, isLoading, isError } = useFetchSectors();

  if (isLoading) return <PageLoader />;
  if (isError || !data) return <PageError />;

  return (
    <div>
      <PageHeader data={data.header} />
      <SectorsList sectors={data.sectors} />
    </div>
  );
};

export default Sectors;
