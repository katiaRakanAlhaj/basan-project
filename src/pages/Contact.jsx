import useFetchContact from "../features/contact/hook/useFetchContact";
import PageHeader from "../components/ui/PageHeader";
import { PageLoader, PageError } from "../components/ui/PageState";
import ContactSection from "../features/contact/components/ContactSection";

const Contact = () => {
  const { data, isLoading, isError } = useFetchContact();

  if (isLoading) return <PageLoader />;
  if (isError || !data) return <PageError />;

  return (
    <div>
      <PageHeader data={data.header} />
      <ContactSection intro={data.intro} enquiryTypes={data.enquiryTypes} info={data.info} />
    </div>
  );
};

export default Contact;
