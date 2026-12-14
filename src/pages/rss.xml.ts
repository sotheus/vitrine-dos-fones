import rss from "@astrojs/rss";
import siteData from "@config/siteData.json";
import { getAllPosts } from "@js/blogUtils";
import { type CollectionEntry, getCollection } from "astro:content";

const authors: CollectionEntry<"authors">[] = await getCollection("authors");

export async function GET(context) {
  const posts = await getAllPosts();
  return rss({
    title: siteData.title,
    description: siteData.description,
    site: context.site,
    xmlns: {
      media: "http://search.yahoo.com/mrss/",
      atom: "http://www.w3.org/2005/Atom",
    },
    customData: `<atom:link href="${new URL("rss.xml", context.site)}" rel="self" type="application/rss+xml" />`,
    items: posts.map((post) => {
      const imageUrl = getImageUrl(post, context.site);
      return {
        title: post.data.title,
        description: post.data.description,
        pubDate: post.data.pubDate,
        author: getAuthorEmail(post.data.authors[0].id)
          ? `${getAuthorEmail(post.data.authors[0].id)} (${getAuthorName(post.data.authors[0].id)})`
          : getAuthorName(post.data.authors[0].id),
        customData: imageUrl
          ? `<media:content medium="image" url="${escapeXml(imageUrl)}" />`
          : "",
        link: `/blog/${post.id}/`,
      };
    }),
  });
}

const getAuthorName = (authorSlug: string) => {
  const author = authors.find((item) => item.id === authorSlug);
  return author?.data.name ?? "Equipe Vitrine dos Fones";
};

const getAuthorEmail = (authorSlug: string) => {
  const author = authors.find((item) => item.id === authorSlug);
  return author?.data.email ?? "";
};

function getImageUrl(post: CollectionEntry<"blog">, site: URL): string {
  const image = post.data.heroImage as unknown;
  if (typeof image === "string") {
    try { return new URL(image, site).toString(); } catch { return ""; }
  }
  if (image && typeof image === "object" && "src" in image && typeof image.src === "string") {
    try { return new URL(image.src, site).toString(); } catch { return ""; }
  }
  return "";
}

function escapeXml(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
