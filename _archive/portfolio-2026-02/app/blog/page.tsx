import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Tag } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog",
  description: "Thoughts, tutorials, and insights about software development",
};

// Sample blog posts - in a real app, these would come from MDX files or a CMS
const blogPosts = [
  {
    slug: "my-journey-into-software-engineering",
    title: "My Journey into Software Engineering",
    excerpt:
      "How I discovered my passion for coding and the path that led me to pursue software engineering as a career.",
    date: "2024-12-15",
    readingTime: 5,
    tags: ["Career", "Personal"],
    image: "/images/blog/journey.jpg",
    featured: true,
  },
  {
    slug: "building-microservices-with-mern",
    title: "Building Microservices Architecture with MERN Stack",
    excerpt:
      "A deep dive into designing and implementing a microservices-based food ordering application using Docker and Kubernetes.",
    date: "2024-11-20",
    readingTime: 12,
    tags: ["Architecture", "MERN", "Docker", "Kubernetes"],
    image: "/images/blog/microservices.jpg",
    featured: true,
  },
  {
    slug: "react-native-vs-kotlin",
    title: "React Native vs Kotlin: Choosing the Right Mobile Framework",
    excerpt:
      "Comparing cross-platform and native development approaches based on my experience building mobile applications.",
    date: "2024-10-10",
    readingTime: 8,
    tags: ["Mobile", "React Native", "Kotlin"],
    image: "/images/blog/mobile.jpg",
    featured: false,
  },
  {
    slug: "leading-agile-teams",
    title: "Lessons Learned from Leading Agile Teams",
    excerpt:
      "Key insights and best practices from my experience as a team lead for academic software projects.",
    date: "2024-09-05",
    readingTime: 6,
    tags: ["Leadership", "Agile", "Teamwork"],
    image: "/images/blog/agile.jpg",
    featured: false,
  },
];

export default function BlogPage() {
  const featuredPosts = blogPosts.filter((post) => post.featured);
  const regularPosts = blogPosts.filter((post) => !post.featured);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="section bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-900">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              My <span className="gradient-text">Blog</span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Thoughts, tutorials, and insights about software development,
              technology, and my journey as a developer.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="py-12">
          <div className="container-custom">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Featured Posts
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group relative bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-card border border-slate-200 dark:border-slate-700 hover:shadow-card-hover transition-all duration-300"
                >
                  {/* Image */}
                  <div className="relative h-48 bg-gradient-to-br from-primary-500/20 to-secondary-500/20">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-6xl opacity-50">📝</span>
                    </div>
                    <div className="absolute top-3 left-3">
                      <Badge variant="accent">Featured</Badge>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400 mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {formatDate(post.date)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {post.readingTime} min read
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <Badge key={tag} variant="outline" size="sm">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Posts */}
      <section className="py-12">
        <div className="container-custom">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
            All Posts
          </h2>
          <div className="space-y-4">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="block p-6 bg-white dark:bg-slate-800 rounded-xl shadow-card border border-slate-200 dark:border-slate-700 hover:shadow-card-hover transition-all duration-300 group"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400 mb-2">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {formatDate(post.date)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {post.readingTime} min read
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors mb-2">
                      {post.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-1">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {post.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="outline" size="sm">
                        <Tag className="w-3 h-3 mr-1" />
                        {tag}
                      </Badge>
                    ))}
                    <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-primary-500 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="section bg-slate-50 dark:bg-slate-900/50">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Stay Updated
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Subscribe to get notified when I publish new articles. No spam,
              unsubscribe at any time.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <Button type="submit" variant="primary">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
