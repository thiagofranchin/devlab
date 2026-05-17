import type { Metadata } from "next";
import { JsonFormatter } from "@/components/json/JsonFormatter";

export const metadata: Metadata = {
  title: "JSON Formatter | DevLab",
  description: "Formate, minifique e valide JSON instantaneamente.",
};

export default function JsonFormatterPage() {
  return <JsonFormatter />;
}
