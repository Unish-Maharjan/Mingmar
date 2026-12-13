import type { Metadata } from "next";
import ContactPage from "@/components/contact/Contactpage";

export const metadata: Metadata = {
  title: "Contact Deutsch Mingmar | Plan Your Nepal Adventure",
  description:
    "Get in touch with Deutsch Mingmar to ask about trekking, expeditions, and custom trips in Nepal.",
};

export default function Page() {
  return <ContactPage />;
}
