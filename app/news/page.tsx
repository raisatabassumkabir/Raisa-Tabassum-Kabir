import { Calendar, ArrowUpRight, TrendingUp, Award, Code2 } from "lucide-react";

const newsItems = [
  {
    id: 1,
    type: "writing",
    title: "New Article: Bangla Sign Language Research",
    date: "2024-05-15",
    excerpt: "Published a deep-dive into building a dataset for Bangla Sign Language recognition, covering data collection, image processing, and feature extraction.",
    icon: Code2,
    link: "/blog/raft-consensus-titan-kv-store",
  },
  {
    id: 2,
    type: "achievement",
    title: "Completed B.Sc. in Computer Science and Engineering",
    date: "2024-04-15",
    excerpt: "Graduated from Southeast University, Dhaka with a CGPA of 3.63/4.00, specializing in Java, Data Structures, and Object-Oriented Programming.",
    icon: Award,
  },
  {
    id: 3,
    type: "project",
    title: "BiyeShaddi Dating App — Real-Time Chat Implemented",
    date: "2024-03-20",
    excerpt: "Added WebSocket-based real-time messaging to the matchmaking platform, enabling instant chat between matched users.",
    icon: TrendingUp,
    link: "/blog/building-horus-distributed-task-queue",
  },
  {
    id: 4,
    type: "project",
    title: "Library Management System Completed",
    date: "2024-02-10",
    excerpt: "Finished building a comprehensive full-stack library management system with role-based access control using Java, JSP/Servlets, and MySQL.",
    icon: TrendingUp,
    link: "/blog/aws-cost-optimization",
  },
  {
    id: 5,
    type: "writing",
    title: "New Article: Building a Responsive Portfolio",
    date: "2024-01-15",
    excerpt: "Wrote about the process of designing and building a fully responsive personal portfolio website from scratch using HTML, CSS, and JavaScript.",
    icon: Code2,
    link: "/blog/p99-performance-optimization",
  },
  {
    id: 6,
    type: "writing",
    title: "New Article: Practical DSA Guide with Java",
    date: "2024-04-05",
    excerpt: "Published a practical guide to data structures and algorithms with Java implementations, connecting concepts to real project applications.",
    icon: Code2,
    link: "/blog/video-automation-at-scale",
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
            <span className="text-gradient">News &amp; Updates</span>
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
            Follow my journey as I continue to learn, build, and grow as a software engineer.
          </p>
          <a
            href="/#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </div>
  );
}
