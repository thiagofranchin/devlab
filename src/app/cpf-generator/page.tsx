import type { Metadata } from "next";
import { CpfGenerator } from "@/components/cpf/CpfGenerator";

export const metadata: Metadata = {
  title: "CPF Generator | DevLab",
  description: "Gere CPFs brasileiros válidos para testes e desenvolvimento.",
};

export default function CpfGeneratorPage() {
  return <CpfGenerator />;
}
