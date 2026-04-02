import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Calendar, Clock, Tag } from "lucide-react"

interface BlogPostProps {
  post: {
    slug: string
    title: string
    excerpt: string
    date: string
    readTime: string
    category: string
    image: string
    content: string
  }
}

export function BlogPost({ post }: BlogPostProps) {
  return (
    <article className="min-h-screen pt-32 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Back Link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Blog
        </Link>

        {/* Header */}
        <header className="mb-12">
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
              {post.category}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {post.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {post.readTime}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance leading-tight">
            {post.title}
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            {post.excerpt}
          </p>
        </header>

        {/* Author */}
        <div className="flex items-center gap-4 p-6 bg-card rounded-xl border border-border mb-12">
          <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-primary/30">
            <Image
              src="/images/profile.png"
              alt="Jaymar Yecyec"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="font-semibold text-foreground">Jaymar Yecyec</p>
            <p className="text-sm text-muted-foreground">Web Developer & Designer</p>
          </div>
        </div>

        {/* Content */}
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            {post.content.split('\n\n').map((paragraph, index) => {
              if (paragraph.startsWith('## ')) {
                return (
                  <h2 key={index} className="text-2xl font-bold text-foreground mt-12 mb-4">
                    {paragraph.replace('## ', '')}
                  </h2>
                )
              }
              if (paragraph.startsWith('```')) {
                const code = paragraph.replace(/```\w*\n?/g, '').trim()
                return (
                  <pre key={index} className="p-4 bg-secondary rounded-lg overflow-x-auto">
                    <code className="text-sm font-mono text-foreground">{code}</code>
                  </pre>
                )
              }
              if (paragraph.trim()) {
                return (
                  <p key={index} className="text-muted-foreground leading-relaxed">
                    {paragraph.trim()}
                  </p>
                )
              }
              return null
            })}
          </div>
        </div>

        {/* Share & Navigation */}
        <div className="mt-16 pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-muted-foreground">
              Thanks for reading! Feel free to share this article.
            </p>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              View More Articles
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
