import type { Metadata } from "next";
import { tracks } from "../lessons";
import { Library } from "./library";

export const metadata: Metadata = { title: "Recursos" };

export default async function Resources({ searchParams }: { searchParams: Promise<{ tema?: string }> }) {
  const { tema } = await searchParams;
  const track = tracks.find(({ id }) => id === tema)?.id ?? "todos";
  return <Library key={track} topic={track} />;
}
