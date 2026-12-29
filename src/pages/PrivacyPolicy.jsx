import { useSiteContent } from "../context/SiteContentContext";
import LegalPage from "../components/Legal/LegalPage";

export default function PrivacyPolicy() {
  const { getPrivacyPolicy } = useSiteContent();
  const data = getPrivacyPolicy();

  return (
    <LegalPage
      data={data}
      defaultTitle="Privacy Policy"
      defaultSubtitle="How we collect, use, and safeguard your personal and medical information."
    />
  );
}