import { projectsFolder } from "@/resources/content";
import { getPosts } from "@/utils/utils";
import { Column, Heading } from "@once-ui-system/core";
import { ui } from "@/resources";
import { ProjectCard } from "@/components";

interface ProjectsProps {
  range?: [number, number?];
  exclude?: string[];
  /** "work": professional projects; "personal": projects with `tag: personal` in front matter */
  kind?: "work" | "personal";
}

export function Projects({ range, exclude, kind = "work" }: ProjectsProps) {
  let allProjects = getPosts(["src", "app", "work", projectsFolder]).filter((post) =>
    kind === "personal" ? post.metadata.tag === "personal" : post.metadata.tag !== "personal",
  );
  if (allProjects.length === 0) return null;

  // Exclude by slug (exact match)
  if (exclude && exclude.length > 0) {
    allProjects = allProjects.filter((post) => !exclude.includes(post.slug));
  }

  const sortedProjects = allProjects.sort((a, b) => {
    return new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime();
  });

  const displayedProjects = range
    ? sortedProjects.slice(range[0] - 1, range[1] ?? sortedProjects.length)
    : sortedProjects;

  return (
    <Column fillWidth gap="xl" marginBottom="40" paddingX="l">
      {kind === "personal" && (
        <Heading as="h2" textVariant="display-strong-xs" align="center" marginTop="40">
          {ui.personalProjects}
        </Heading>
      )}
      {displayedProjects.map((post, index) => (
        <ProjectCard
          priority={index < 2}
          key={post.slug}
          href={`/work/${post.slug}`}
          images={post.metadata.images}
          title={post.metadata.title}
          description={post.metadata.summary}
          hasContent={post.content.trim() !== ""}
          avatars={
            post.metadata.team?.map((member) => ({
              src: member.avatar,
              "aria-label": member.name,
            })) || []
          }
          link={post.metadata.link || ""}
        />
      ))}
    </Column>
  );
}
