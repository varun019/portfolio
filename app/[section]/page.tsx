import Portfolio from "@/components/Portfolio";

interface SectionPageProps {
  params: Promise<{
    section: string;
  }>;
}

export default async function SectionPage({ params }: SectionPageProps) {
  const { section } = await params;
  return <Portfolio initialSection={section} />;
}
