import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, Clock, ArrowLeft, ArrowRight } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";

const BLOG_DIR = path.join(process.cwd(), "content/blog");

interface BlogPost {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  readTime: string;
  content: string;
}

function getBlogPost(slug: string): BlogPost | null {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);

  if (!fs.existsSync(filePath)) return null;

  const content = fs.readFileSync(filePath, "utf-8");

  // Extract frontmatter
  const titleMatch = content.match(/title:\s*"([^"]+)"/);
  const dateMatch = content.match(/date:\s*"([^"]+)"/);
  const categoryMatch = content.match(/category:\s*"([^"]+)"/);
  const excerptMatch = content.match(/excerpt:\s*"([^"]+)"/);
  const readTimeMatch = content.match(/readTime:\s*"([^"]+)"/);

  // Remove frontmatter from content
  const bodyContent = content.replace(/^---[\s\S]*?---\n/, "");

  return {
    slug,
    title: titleMatch?.[1] || slug,
    date: dateMatch?.[1] || "",
    category: categoryMatch?.[1] || "General",
    excerpt: excerptMatch?.[1] || "",
    readTime: readTimeMatch?.[1] || "5 min",
    content: bodyContent,
  };
}

function getAllBlogSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];

  const filenames = fs.readdirSync(BLOG_DIR);
  return filenames
    .filter((name) => name.endsWith(".mdx"))
    .map((name) => name.replace(/\.mdx$/, ""));
}

export async function generateStaticParams() {
  const slugs = getAllBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getBlogPost(params.slug);
  if (!post) return {};

  return {
    title: `${post.title} | Raisa Tabassum Kabir`,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPost(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen pt-20">
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft size={18} />
          Back to Blog
        </Link>

        {/* Header */}
        <header className="mb-12">
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
            <div className="flex items-center gap-1">
              <Calendar size={14} />
              <time>
                {new Date(post.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </time>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Clock size={14} />
              <span>{post.readTime} read</span>
            </div>
            <span>•</span>
            <span className="text-primary">{post.category}</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {post.title}
          </h1>

          <p className="text-xl text-muted-foreground">{post.excerpt}</p>
        </header>

        {/* Content */}
        <div className="prose prose-invert prose-lg max-w-none">
          <MDXRemote source={post.content} />
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-border/50">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-primary hover:underline"
          >
            <ArrowLeft size={18} />
            Back to all posts
          </Link>
        </footer>
      </article>
    </div>
  );
}
