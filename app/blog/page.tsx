import fs from "fs";
import path from "path";
import Link from "next/link";
import { Calendar, Clock, ArrowRight, Tag } from "lucide-react";

const BLOG_DIR = path.join(process.cwd(), "content/blog");

interface BlogPost {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  readTime: string;
}

function parseBlogPost(filename: string): BlogPost | null {
  const filePath = path.join(BLOG_DIR, filename);
  const content = fs.readFileSync(filePath, "utf-8");

  // Extract frontmatter
  const titleMatch = content.match(/title:\s*"([^"]+)"/);
  const dateMatch = content.match(/date:\s*"([^"]+)"/);
  const categoryMatch = content.match(/category:\s*"([^"]+)"/);
  const excerptMatch = content.match(/excerpt:\s*"([^"]+)"/);
  const readTimeMatch = content.match(/readTime:\s*"([^"]+)"/);

  if (!titleMatch || !dateMatch) return null;

  return {
    slug: filename.replace(/\.mdx$/, ""),
    title: titleMatch[1],
    date: dateMatch[1],
    category: categoryMatch?.[1] || "General",
    excerpt: excerptMatch?.[1] || "",
    readTime: readTimeMatch?.[1] || "5 min",
  };
}

function getAllBlogPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];

  const filenames = fs.readdirSync(BLOG_DIR);
  const posts = filenames
    .filter((name) => name.endsWith(".mdx"))
    .map(parseBlogPost)
    .filter((post): post is BlogPost => post !== null);

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

const categories = ["All", "Distributed Systems", "Performance", "Cloud", "AI/ML"];

export default function BlogPage() {
  const posts = getAllBlogPosts();

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Blog</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Thoughts on distributed systems, performance optimization,
            and cloud architecture. Join 15K+ monthly readers.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mt-8">
          {categories.map((cat) => (
            <button
              key={cat}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-colors bg-primary text-primary-foreground"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Blog Posts */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid gap-8">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block glass p-6 md:p-8 rounded-xl hover:glow-hover transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                {/* Date & Read Time */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground md:w-40 shrink-0">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    <time>
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </time>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-flex items-center gap-1 px-2 py-1 text-xs bg-primary/20 text-primary rounded-full">
                      <Tag size={12} />
                      {post.category}
                    </span>
                  </div>
                  <h2 className="text-2xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-muted-foreground line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>

                {/* Arrow */}
                <div className="hidden md:flex items-center">
                  <ArrowRight
                    size={20}
                    className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Newsletter CTA */}
        <div className="mt-16 glass rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Subscribe to the Newsletter</h3>
          <p className="text-muted-foreground mb-6">
            Get the latest posts delivered straight to your inbox.
          </p>
          <a
            href="#newsletter"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all"
          >
            Subscribe Now
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </div>
  );
}
