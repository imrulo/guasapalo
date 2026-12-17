import { Story } from "@/components/Story";
import { notFound } from "next/navigation";
import { getGuide, guides } from "@/lib/guides";
import { pageMeta } from "@/lib/site";

type GuideParams = PageProps<"/guias/[slug]">;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: GuideParams) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) {
    return {};
  }
  return pageMeta({
    title: guide.title,
    art: guide.art,
    description: guide.description,
    path: `/guias/${guide.slug}`,
  });
}

export default async function GuidePage({ params }: GuideParams) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) {
    notFound();
  }
  return <Story guide={guide} folder="guias" />;
}
