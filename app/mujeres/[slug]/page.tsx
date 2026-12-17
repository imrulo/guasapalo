import { Story } from "@/components/Story";
import { notFound } from "next/navigation";
import { getWomenGuide, womenGuides } from "@/lib/women-guides";
import { pageMeta } from "@/lib/site";

type WomenGuideParams = PageProps<"/mujeres/[slug]">;

export function generateStaticParams() {
  return womenGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: WomenGuideParams) {
  const { slug } = await params;
  const guide = getWomenGuide(slug);
  if (!guide) {
    return {};
  }
  return pageMeta({
    title: guide.title,
    art: guide.art,
    description: guide.description,
    path: `/mujeres/${guide.slug}`,
  });
}

export default async function WomenGuidePage({ params }: WomenGuideParams) {
  const { slug } = await params;
  const guide = getWomenGuide(slug);
  if (!guide) {
    notFound();
  }
  return <Story guide={guide} folder="mujeres" />;
}
