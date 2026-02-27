import { permanentRedirect } from "next/navigation";

export default function LegacySmsTermsPage() {
  permanentRedirect("/terms/sms");
}
