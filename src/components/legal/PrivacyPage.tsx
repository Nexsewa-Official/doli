import { routes } from "../../config/router";
import LegalDocumentLayout from "./LegalDocumentLayout";

export default function PrivacyPage() {
  return (
    <LegalDocumentLayout
      title="Privacy Policy"
      file="./privacy-policy.txt"
      publicPath="public/privacy-policy.txt"
      otherPath={routes.terms}
      otherLabel="Terms of Service"
    />
  );
}
