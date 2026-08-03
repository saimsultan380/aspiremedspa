import { PageShell } from "@/components/ui";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  return <PageShell title={`Servicio: ${slug}`} locale="es" />;
}
