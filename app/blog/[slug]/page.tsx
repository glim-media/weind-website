import { notFound, permanentRedirect } from "next/navigation";
import siteContent from "../../site-content.json";

export default async function BlogAlias({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!siteContent.some(item => item.type === "post" && item.slug === slug)) notFound();
  permanentRedirect(`/${slug}/`);
}
