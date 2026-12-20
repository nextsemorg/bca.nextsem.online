import { redirect } from "next/navigation";

export const metadata = {
  title: "Redirecting to Practical Guide...",
  robots: { index: false, follow: true },
};

export default function BcaPracticalHowItWorksRedirectPage() {
  redirect("https://nextsem.online/practical/how-it-works");
}
