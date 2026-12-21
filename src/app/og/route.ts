import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { renderOgImage } from "@/lib/og-image";
import { getAllPosts } from "@/lib/posts";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const type = params.get("type");
  const slug = params.get("slug");
  if (type === "post") {
    const post = getAllPosts().find((item) => item.slug === slug);
    return post ? renderOgImage(post.title, "Posts") : new Response("Not Found", { status: 404 });
  }
  if (type === "project") {
    const project = projects.find((item) => item.slug === slug);
    return project
      ? renderOgImage(project.title, "Projects")
      : new Response("Not Found", { status: 404 });
  }
  return renderOgImage(profile.headline, "Portfolio");
}
