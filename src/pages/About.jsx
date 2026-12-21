import useFetchAbout from "../features/about/hook/useFetchAbout";
import PageHeader from "../components/ui/PageHeader";
import { PageLoader, PageError } from "../components/ui/PageState";
import AboutContent from "../features/about/components/AboutContent";
import AboutBlock from "../features/about/components/AboutBlock";
import ValuesList from "../features/about/components/ValuesList";
import ScrollToTop from "../components/scrollToTop/ScrollToTop";

const About = () => {
  const { data, isLoading, isError } = useFetchAbout();

  if (isLoading) return <PageLoader />;
  if (isError || !data) return <PageError />;

  return (
    <div>
      <ScrollToTop />
      <PageHeader data={data.header} />
      <AboutContent>
        <AboutBlock data={data.story} />
        <AboutBlock data={data.mission} />
        <AboutBlock data={data.vision} />
        <ValuesList data={data.values} />
      </AboutContent>
    </div>
  );
};

export default About;
