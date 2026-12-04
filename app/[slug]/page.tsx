import { notFound, permanentRedirect } from "next/navigation";

export default async function LegacyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === "profile") permanentRedirect("/about/");
  notFound();
}
