import { projects } from "../../../projects";
import Study from "../../../study";
type Props = { params: Promise<{ slug: keyof typeof projects }> };
export const dynamicParams = false;
export const generateStaticParams = () =>
  Object.keys(projects).map((slug) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const p = projects[(await params).slug];
  return { title: p.name + " case study", description: p.intro };
}
export default async function Project({ params }: Props) {
  return <Study slug={(await params).slug} home="/shell/" />;
}
