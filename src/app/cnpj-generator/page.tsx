import type { Metadata } from "next";
import { CnpjGenerator } from "@/components/cnpj/CnpjGenerator";

export const metadata: Metadata = {
  title: "CNPJ Generator | DevLab",
  description: "Gere CNPJs brasileiros válidos para testes e desenvolvimento.",
};

export default function CnpjGeneratorPage() {
  return <CnpjGenerator />;
}
