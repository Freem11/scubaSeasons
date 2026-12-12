import LegalDocument from "../legal/LegalDocument.tsx";
// The policy text. Change the text in this file; the layout is in LegalDocument.tsx.
import privacyPolicyText from "./privacyPolicy.md?raw";

export default function PrivacyPolicy() {
  return <LegalDocument text={privacyPolicyText} />;
}
