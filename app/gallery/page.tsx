"use client";

import { useState } from "react";
import { X, ZoomIn } from "lucide-react";
import Image from "next/image";

const galleries = [
  {
    id: "projects",
    name: "Project Screenshots",
    description: "Screenshots of my projects and work",
  },
  {
    id: "conferences",
    name: "Conferences",
    description: "Photos from conferences and events",
  },
  {
    id: "architecture",
    name: "Architecture Diagrams",
    description: "System architecture diagrams and designs",
  },
];

// Placeholder images - replace with your actual images
const images = [
  {
    id: 1,
    src: "/images/gallery/project-1.jpg",
    alt: "Vela Video Editor Interface",
    category: "projects",
    title: "Vela Video Editor",
    description: "Browser-based video editor interface",
  },
  {
    id: 2,
    src: "/images/gallery/project-2.jpg",
    alt: "P99 Performance Dashboard",
    category: "projects",
    title: "P99 Performance Metrics",
    description: "Lighthouse score optimization results",
  },
  {
    id: 3,
    src: "/images/gallery/arch-1.jpg",
    alt: "Horus Architecture Diagram",
    category: "architecture",
    title: "Horus Task Queue",
    description: "Distributed task queue architecture",
  },
  {
    id: 4,
    src: "/images/gallery/arch-2.jpg",
    alt: "System Architecture Diagram",
    category: "architecture",
    title: "Booking System",
    description: "HIPAA-compliant scheduling platform",
  },
  {
    id: 5,
    src: "/images/gallery/conference-1.jpg",
    alt: "Conference Speaking",
    category: "conferences",
    title: "Tech Conference 2024",
    description: "Speaking about distributed systems",
  },
  {
    id: 6,
    src: "/images/gallery/project-3.jpg",
    alt: "Titan KV Store Dashboard",
    category: "projects",
    title: "Titan Dashboard",
    description: "Distributed KV store monitoring",
  },
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState<typeof images[0] | null>(null);

  const filteredImages =
    selectedCategory === "all"
      ? images
      : images.filter((img) => img.category === selectedCategory);

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Gallery</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Project screenshots, conference photos, and architecture diagrams.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mt-8">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedCategory === "all"
                ? "bg-primary text-primary-foreground"
                : "glass hover:bg-muted/50"
            }`}
          >
            All
          </button>
          {galleries.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === cat.id
                  ? "bg-primary text-primary-foreground"
                  : "glass hover:bg-muted/50"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              onClick={() => setSelectedImage(image)}
              className="group relative aspect-square glass rounded-xl overflow-hidden cursor-pointer hover:glow-hover transition-all"
            >
              {/* Image */}
              <div className="absolute inset-0 bg-muted flex items-center justify-center">
                <span className="text-muted-foreground text-sm">
                  {image.title}
                </span>
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-semibold">{image.title}</h3>
                  <p className="text-white/80 text-sm">{image.description}</p>
                </div>
                <button className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur hover:bg-white/30 transition-colors">
                  <ZoomIn size={20} className="text-white" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Placeholder Message */}
        {filteredImages.length === 0 && (
          <div className="glass rounded-xl p-12 text-center">
            <p className="text-muted-foreground">
              No images found in this category.
            </p>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <X size={24} className="text-white" />
          </button>

          <div
            className="max-w-5xl max-h-[90vh] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-muted rounded-xl aspect-video flex items-center justify-center">
              <div className="text-center p-8">
                <h3 className="text-2xl font-bold mb-2">{selectedImage.title}</h3>
                <p className="text-muted-foreground mb-4">
                  {selectedImage.description}
                </p>
                <p className="text-sm text-muted-foreground">
                  Add your image at: <code className="bg-background px-2 py-1 rounded">{selectedImage.src}</code>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
