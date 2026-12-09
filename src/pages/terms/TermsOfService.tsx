import LegalDocument from "../legal/LegalDocument.tsx";
// The Terms text. Change the text in this file; the layout is in LegalDocument.tsx.
import termsOfServiceText from "./termsOfService.md?raw";

export default function TermsOfService() {
  return <LegalDocument text={termsOfServiceText} />;
}
