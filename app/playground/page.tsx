import type { Metadata } from "next";
import { lessons, tracks } from "../lessons";
import { Exercise } from "./exercise";

type Query = Promise<{ trilha?: string; licao?: string; modo?: string }>;

async function getLesson(searchParams: Query) {
  const { trilha, licao, modo } = await searchParams;
  const track = tracks.find(({ id }) => id === trilha) ?? tracks[0];
  const lesson = lessons.find(({ id, track: current }) => id === licao && current === track.id)
    ?? lessons.find(({ track: current }) => current === track.id) ?? lessons[0];
  return { lesson, modo };
}

export async function generateMetadata({ searchParams }: { searchParams: Query }): Promise<Metadata> {
  const { lesson } = await getLesson(searchParams);
  return { title: lesson.title + " · Playground" };
}

export default async function Playground({ searchParams }: { searchParams: Query }) {
  const { lesson, modo } = await getLesson(searchParams);
  return <Exercise key={lesson.id + modo} lessonId={lesson.id} initialReader={modo === "leitor"} />;
}
