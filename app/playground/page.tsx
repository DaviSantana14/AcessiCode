import type { Metadata } from "next";
import { tracks } from "../lessons";
import { Exercise } from "./exercise";

export const metadata: Metadata = { title: "Playground" };

export default async function Playground({ searchParams }: { searchParams: Promise<{ trilha?: string | string[] }> }) {
  const { trilha } = await searchParams;
  const track = tracks.find(({ id }) => id === trilha) ?? tracks[0];
  return <Exercise key={track.id} track={track} />;
}
