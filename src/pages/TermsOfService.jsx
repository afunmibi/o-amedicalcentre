import { useSiteContent } from "../context/SiteContentContext";
import LegalPage from "../components/Legal/LegalPage";

export default function TermsOfService() {
  const { getTermsOfService } = useSiteContent();
  const data = getTermsOfService();

  return (
    <LegalPage
      data={data}
      defaultTitle="Terms of Service"
      defaultSubtitle="The terms and conditions governing use of our website and services."
    />
  );
}