import { Calendar, ArrowUpRight, TrendingUp, Award, Code2 } from "lucide-react";

const newsItems = [
  {
    id: 1,
    type: "achievement",
    title: "P99 Case Study Reaches 15K+ Monthly Readers",
    date: "2024-05-01",
    excerpt: "The performance optimization case study continues to help developers worldwide improve their application performance.",
    icon: Award,
    link: "https://ahmadstx.com/p99",
  },
  {
    id: 2,
    type: "project",
    title: "Horus Task Queue Now Processing 12K+ Tasks/Second",
    date: "2024-04-15",
    excerpt: "Major milestone for our distributed task queue as it handles record throughput while maintaining sub-5ms latency.",
    icon: TrendingUp,
  },
  {
    id: 3,
    type: "writing",
    title: "New Article: Raft Consensus Implementation",
    date: "2024-05-15",
    excerpt: "Published a deep-dive into implementing Raft consensus from scratch for the Titan KV store project.",
    icon: Code2,
    link: "/blog/raft-consensus-titan-kv-store",
  },
  {
    id: 4,
    type: "achievement",
    title: "AWS Solutions Architect Certification Renewed",
    date: "2024-03-01",
    excerpt: "Successfully renewed AWS SAA-C03 certification, staying current with latest AWS services and best practices.",
    icon: Award,
  },
  {
    id: 5,
    type: "project",
    title: "Vela Video Editor Production Launch",
    date: "2024-02-20",
    excerpt: "Vela is now in production, helping e-commerce clients automate video creation at scale.",
    icon: TrendingUp,
    link: "https://vela-smoky.vercel.app",
  },
  {
    id: 6,
    type: "achievement",
    title: "KCNA Certification Earned",
    date: "2024-01-10",
    excerpt: "Obtained Kubernetes & Cloud Native Associate certification from Linux Foundation.",
    icon: Award,
  },
];

function NewsCard({ item }: { item: typeof newsItems[0] }) {
  const Icon = item.icon;

  return (
    <article className="glass p-6 rounded-xl hover:glow-hover transition-all group">
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className="p-3 rounded-lg bg-primary/20 shrink-0">
          <Icon className="text-primary" size={20} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <Calendar size={14} />
            <time>
              {new Date(item.date).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </time>
          </div>
          <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
            {item.link ? (
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1"
              >
                {item.title}
                <ArrowUpRight size={14} />
              </a>
            ) : (
              item.title
            )}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {item.excerpt}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function NewsPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">News & Updates</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Latest updates on my work, achievements, and what I&apos;m building.
          </p>
        </div>
      </div>

      {/* News Items */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {newsItems.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>

        {/* Connect CTA */}
        <div className="mt-16 glass rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
          <p className="text-muted-foreground mb-6">
            Subscribe to my newsletter to get the latest news and updates delivered to your inbox.
          </p>
          <a
            href="/#newsletter"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all"
          >
            Subscribe to Newsletter
          </a>
        </div>
      </div>
    </div>
  );
}
