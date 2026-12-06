import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Tag, Share2, Twitter, Linkedin, Facebook } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/utils";

// Sample blog post data - in a real app, this would come from MDX files
const blogPosts: Record<string, {
  title: string;
  excerpt: string;
  date: string;
  readingTime: number;
  tags: string[];
  content: string;
}> = {
  "my-journey-into-software-engineering": {
    title: "My Journey into Software Engineering",
    excerpt:
      "How I discovered my passion for coding and the path that led me to pursue software engineering as a career.",
    date: "2024-12-15",
    readingTime: 5,
    tags: ["Career", "Personal"],
    content: `
## How It All Started

My journey into software engineering began during my school days at Dharmaraja College, Kandy. While many of my peers were focused on traditional career paths, I found myself drawn to the world of technology and problem-solving.

## The Early Days

I still remember the first time I wrote a simple program. It was a basic calculator, but the feeling of creating something from scratch was exhilarating. That moment sparked a curiosity that would eventually shape my entire career.

## Choosing Software Engineering

When it came time to choose a university program, the decision was clear. I enrolled at SLIIT (Sri Lanka Institute of Information Technology) to pursue a BSc (Hons) in Information Technology with a specialization in Software Engineering.

## Key Learnings Along the Way

### 1. Fundamentals Matter
Understanding the basics of programming, data structures, and algorithms has been invaluable. These fundamentals serve as the foundation for everything I build.

### 2. Practice Makes Perfect
Building projects is the best way to learn. From simple applications to complex microservices architectures, each project has taught me something new.

### 3. Collaboration is Key
Working in teams, leading Agile sprints, and participating in code reviews have improved not just my technical skills but also my communication and leadership abilities.

### 4. Never Stop Learning
Technology evolves rapidly. Staying updated with the latest frameworks, tools, and best practices is essential in this field.

## Looking Ahead

As I approach my graduation in 2026, I'm excited about the opportunities ahead. Whether it's building scalable web applications, exploring mobile development, or diving deeper into cloud technologies, I'm ready for the challenges that lie ahead.

## Advice for Aspiring Developers

If you're considering a career in software engineering, here's my advice:

1. **Start small** - Begin with the basics and gradually take on more complex projects
2. **Build things** - Create projects that solve real problems
3. **Join communities** - Connect with other developers, attend meetups, and contribute to open source
4. **Stay curious** - Always be learning and exploring new technologies

Thank you for reading about my journey. Feel free to reach out if you have any questions or want to connect!
    `,
  },
  "building-microservices-with-mern": {
    title: "Building Microservices Architecture with MERN Stack",
    excerpt:
      "A deep dive into designing and implementing a microservices-based food ordering application using Docker and Kubernetes.",
    date: "2024-11-20",
    readingTime: 12,
    tags: ["Architecture", "MERN", "Docker", "Kubernetes"],
    content: `
## Introduction

In this article, I'll share my experience building a microservices-based food ordering application as part of my academic project. This architecture allowed us to create a scalable, maintainable, and independently deployable system.

## Why Microservices?

Traditional monolithic applications can become difficult to maintain and scale as they grow. Microservices architecture addresses these challenges by:

- **Independent scaling**: Scale individual services based on demand
- **Technology flexibility**: Use different technologies for different services
- **Fault isolation**: If one service fails, others continue to work
- **Team autonomy**: Different teams can work on different services independently

## Architecture Overview

Our food ordering system consists of several microservices:

1. **User Service** - Handles authentication and user management
2. **Restaurant Service** - Manages restaurant listings and menus
3. **Order Service** - Processes and tracks orders
4. **Notification Service** - Sends email and push notifications
5. **API Gateway** - Routes requests to appropriate services

## Technology Stack

- **Frontend**: React.js with TypeScript
- **Backend**: Node.js with Express.js
- **Database**: MongoDB for each service (database per service pattern)
- **Message Broker**: Redis for inter-service communication
- **Containerization**: Docker
- **Orchestration**: Kubernetes

## Implementation Highlights

### Docker Configuration

Each service has its own Dockerfile:

\`\`\`dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
\`\`\`

### Kubernetes Deployment

We used Kubernetes for container orchestration, which provided:

- Automatic scaling based on load
- Rolling updates for zero-downtime deployments
- Self-healing capabilities

### API Gateway

The API Gateway handles:
- Request routing
- Authentication
- Rate limiting
- Load balancing

## Challenges Faced

1. **Data consistency** across services
2. **Distributed tracing** and debugging
3. **Network latency** between services
4. **Complex deployment** pipeline

## Lessons Learned

- Start with a monolith and split when necessary
- Implement proper logging and monitoring from day one
- Use circuit breakers to handle service failures
- Document your APIs thoroughly

## Conclusion

Building a microservices architecture was a challenging but rewarding experience. It taught me valuable lessons about system design, distributed systems, and the importance of proper planning.

If you're considering microservices for your project, make sure you have a clear understanding of your requirements and the complexity involved. Sometimes, a well-structured monolith is the better choice.
    `,
  },
};

export async function generateStaticParams() {
  return Object.keys(blogPosts).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = blogPosts[params.slug];

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: ["Lasitha Athulathmudali"],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = blogPosts[params.slug];

  if (!post) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Post Not Found
          </h1>
          <Link href="/blog">
            <Button variant="primary">Back to Blog</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="py-12 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-900">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <Link
              href="/blog"
              className="inline-flex items-center text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Link>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              {post.title}
            </h1>

            <p className="text-lg text-slate-600 dark:text-slate-400 mb-6">
              {post.excerpt}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400 mb-6">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {formatDate(post.date)}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {post.readingTime} min read
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="primary">
                  <Tag className="w-3 h-3 mr-1" />
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container-custom">
          <article className="max-w-3xl mx-auto prose prose-slate dark:prose-invert prose-lg">
            <div
              dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br />').replace(/## /g, '<h2>').replace(/### /g, '<h3>') }}
            />
          </article>
        </div>
      </section>

      {/* Share */}
      <section className="py-8 border-t border-slate-200 dark:border-slate-800">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
              <Share2 className="w-5 h-5" />
              <span>Share this article</span>
            </div>
            <div className="flex gap-3">
              <a
                href="#"
                className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                aria-label="Share on Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                aria-label="Share on LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                aria-label="Share on Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
