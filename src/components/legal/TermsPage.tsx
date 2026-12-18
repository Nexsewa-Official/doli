import { routes } from "../../config/router";
import LegalDocumentLayout from "./LegalDocumentLayout";

export default function TermsPage() {
  return (
    <LegalDocumentLayout
      title="Terms of Service"
      file="./terms.txt"
      publicPath="public/terms.txt"
      otherPath={routes.privacy}
      otherLabel="Privacy Policy"
    />
  );
}
