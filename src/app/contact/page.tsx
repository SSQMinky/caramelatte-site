import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with Mela (caramelatte) for collaborations, commissions, or to follow her illustrations and animations.",
};

export default function ContactPage() {
  return <ContactClient />;
}
