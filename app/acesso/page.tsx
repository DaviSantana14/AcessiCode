import type { Metadata } from "next";
import { AccessForm } from "./access-form";

export const metadata: Metadata = { title: "Acesso" };

export default async function Access({ searchParams }: { searchParams: Promise<{ perfil?: string }> }) {
  const { perfil } = await searchParams;
  return <AccessForm key={perfil} initialRole={perfil === "educador" ? "educador" : "estudante"} />;
}
