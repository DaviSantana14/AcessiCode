import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { tracks } from "../../lessons";
import { Course } from "./course";

export function generateStaticParams() {
  return tracks.map(({ id }) => ({ trilha: id }));
}

type CourseParams = Promise<{ trilha: string }>;

export async function generateMetadata({ params }: { params: CourseParams }): Promise<Metadata> {
  const { trilha } = await params;
  return { title: tracks.find(({ id }) => id === trilha)?.title ?? "Trilhas" };
}

export default async function CoursePage({ params }: { params: CourseParams }) {
  const { trilha } = await params;
  const track = tracks.find(({ id }) => id === trilha);
  if (!track) notFound();
  return <Course track={track} />;
}
