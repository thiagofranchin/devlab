import type { Metadata } from "next";
import { LoremGenerator } from "@/components/lorem/LoremGenerator";

export const metadata: Metadata = {
  title: "Lorem Ipsum Generator | DevLab",
  description: "Gere textos lorem ipsum para protótipos e layouts.",
};

export default function LoremIpsumPage() {
  return <LoremGenerator />;
}
