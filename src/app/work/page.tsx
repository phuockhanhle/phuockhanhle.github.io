import { Column, Heading, Meta, Schema } from "@once-ui-system/core";
import { notFound } from "next/navigation";
import { isRouteEnabled } from "@/utils/routes";
import { baseURL, about, home, person, work } from "@/resources";
import { canonicalAlternates } from "@/utils/seo";
import { Projects } from "@/components/work/Projects";

export async function generateMetadata() {
  const metadata = Meta.generate({
    title: work.title,
    description: work.description,
    baseURL: baseURL,
    image: home.image,
    path: work.path,
    alternates: canonicalAlternates(work.path),
  });
  // Meta.generate writes a canonical only alongside language alternates.
  return { ...metadata, alternates: { canonical: metadata.openGraph.url } };
}

export default function Work() {
  if (!isRouteEnabled("/work")) notFound();

  return (
    <Column maxWidth="m" paddingTop="24">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={work.path}
        title={work.title}
        description={work.description}
        image={home.image}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Heading marginBottom="l" textVariant="heading-strong-xl" align="center">
        {work.title}
      </Heading>
      <Projects />
      <Projects kind="personal" />
    </Column>
  );
}
