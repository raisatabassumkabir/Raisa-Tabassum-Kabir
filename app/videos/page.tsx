import { Youtube, Play } from "lucide-react";

const videoCategories = [
  { id: "all", name: "All Videos" },
  { id: "talks", name: "Conference Talks" },
  { id: "tutorials", name: "Tutorials" },
  { id: "demos", name: "Project Demos" },
];

// Placeholder videos - add your actual YouTube video IDs
const videos = [
  {
    id: "placeholder-1",
    title: "Distributed Systems: Building for Scale",
    description: "Conference talk about building distributed systems that handle millions of requests.",
    category: "talks",
    thumbnail: "/images/videos/thumbnail-1.jpg",
    youtubeId: "", // Add your YouTube video ID
    duration: "45:00",
  },
  {
    id: "placeholder-2",
    title: "Performance Optimization Masterclass",
    description: "Deep dive into performance optimization techniques for modern web applications.",
    category: "tutorials",
    thumbnail: "/images/videos/thumbnail-2.jpg",
    youtubeId: "",
    duration: "32:15",
  },
  {
    id: "placeholder-3",
    title: "Vela: Browser Video Editor Demo",
    description: "Demonstration of Vela, a high-performance browser-based video editor.",
    category: "demos",
    thumbnail: "/images/videos/thumbnail-3.jpg",
    youtubeId: "",
    duration: "12:30",
  },
  {
    id: "placeholder-4",
    title: "Building a Task Queue with Go and Redis",
    description: "Tutorial on building high-throughput task queues using Go and Redis.",
    category: "tutorials",
    thumbnail: "/images/videos/thumbnail-4.jpg",
    youtubeId: "",
    duration: "28:45",
  },
  {
    id: "placeholder-5",
    title: "Cloud Cost Optimization Strategies",
    description: "Practical strategies for reducing AWS cloud infrastructure costs.",
    category: "talks",
    thumbnail: "/images/videos/thumbnail-5.jpg",
    youtubeId: "",
    duration: "38:20",
  },
  {
    id: "placeholder-6",
    title: "Horus: Distributed Task Queue Architecture",
    description: "Architecture deep-dive into Horus, our custom distributed task queue.",
    category: "demos",
    thumbnail: "/images/videos/thumbnail-6.jpg",
    youtubeId: "",
    duration: "18:45",
  },
];

export default function VideosPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Videos</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Conference talks, tutorials, and project demonstrations.
            Subscribe to my YouTube channel for more content.
          </p>
        </div>

        {/* YouTube Channel Link */}
        <a
          href="https://youtube.com/@ahmadstx"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700 transition-colors"
        >
          <Youtube size={20} />
          Subscribe on YouTube
        </a>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-wrap gap-2">
          {videoCategories.map((cat) => (
            <button
              key={cat.id}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-colors bg-primary text-primary-foreground"
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Video Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <div
              key={video.id}
              className="group glass rounded-xl overflow-hidden hover:glow-hover transition-all"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video bg-muted">
                {video.youtubeId ? (
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${video.youtubeId}`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0"
                  />
                ) : (
                  <>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-primary/80 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play size={32} className="text-white ml-1" />
                      </div>
                    </div>
                    {/* Duration Badge */}
                    <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 text-white text-xs rounded">
                      {video.duration}
                    </div>
                  </>
                )}
              </div>

              {/* Info */}
              <div className="p-4">
                <h3 className="font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {video.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {video.description}
                </p>
                <span className="inline-block mt-2 px-2 py-1 text-xs bg-muted rounded-full">
                  {videoCategories.find((c) => c.id === video.category)?.name}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Coming Soon Message */}
        {videos.every((v) => !v.youtubeId) && (
          <div className="mt-12 glass rounded-xl p-8 text-center">
            <Youtube size={48} className="mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">More Videos Coming Soon</h3>
            <p className="text-muted-foreground">
              I&apos;m currently working on creating more video content.
              Subscribe to get notified when new videos are published.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
