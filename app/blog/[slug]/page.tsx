import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { BlogPost } from "@/components/blog-post"
import { notFound } from "next/navigation"

const blogPosts = [
  {
    slug: "getting-started-with-nextjs",
    title: "Getting Started with Next.js 16: A Complete Guide",
    excerpt:
      "Learn how to build modern web applications with Next.js 16. This comprehensive guide covers everything from setup to deployment.",
    date: "March 28, 2026",
    readTime: "8 min read",
    category: "Tutorial",
    image: "/images/blog/nextjs-guide.jpg",
    content: `
## Introduction

Next.js 16 brings exciting new features and improvements that make building web applications even more enjoyable. In this guide, we'll explore everything you need to know to get started.

## What's New in Next.js 16

Next.js 16 introduces several groundbreaking features:

- **Turbopack is now stable** - The new default bundler offers significantly faster build times
- **React Compiler Support** - Stable support for the React Compiler
- **Improved Caching APIs** - New revalidateTag and updateTag functions

## Setting Up Your Project

To create a new Next.js 16 project, run:

\`\`\`bash
npx create-next-app@latest my-app
\`\`\`

This will set up a new project with all the latest features enabled by default.

## Project Structure

Next.js 16 uses the App Router by default, which provides a more intuitive way to organize your application.

## Conclusion

Next.js 16 is a significant release that improves developer experience and application performance. Start building with it today!
    `,
  },
  {
    slug: "tailwind-css-best-practices",
    title: "Tailwind CSS Best Practices for Clean Code",
    excerpt:
      "Discover the best practices for writing maintainable and scalable Tailwind CSS code in your projects.",
    date: "March 20, 2026",
    readTime: "6 min read",
    category: "CSS",
    image: "/images/blog/tailwind-tips.jpg",
    content: `
## Introduction

Tailwind CSS has revolutionized how we write CSS, but with great power comes great responsibility. Let's explore best practices for keeping your code clean.

## Use Component Extraction

Instead of repeating the same utility classes, extract them into reusable components.

## Leverage @apply Sparingly

While @apply can help reduce repetition, overusing it defeats the purpose of utility-first CSS.

## Organize Your Classes

Keep your utility classes organized in a consistent order: layout, spacing, typography, colors, and effects.

## Conclusion

Following these practices will help you write maintainable Tailwind CSS that scales with your project.
    `,
  },
  {
    slug: "react-performance-optimization",
    title: "React Performance Optimization Techniques",
    excerpt:
      "Learn essential techniques to optimize your React applications for better performance and user experience.",
    date: "March 15, 2026",
    readTime: "10 min read",
    category: "React",
    image: "/images/blog/react-performance.jpg",
    content: `
## Introduction

Performance is crucial for user experience. Let's explore techniques to make your React apps lightning fast.

## Use React.memo Wisely

React.memo can prevent unnecessary re-renders, but use it only when needed.

## Implement Code Splitting

Split your code into smaller chunks that load on demand using dynamic imports.

## Optimize Images

Use Next.js Image component for automatic optimization.

## Conclusion

Apply these techniques judiciously to achieve the best performance without over-optimizing.
    `,
  },
  {
    slug: "web-accessibility-guide",
    title: "Building Accessible Web Applications",
    excerpt:
      "A comprehensive guide to making your web applications accessible to all users.",
    date: "March 10, 2026",
    readTime: "7 min read",
    category: "Accessibility",
    image: "/images/blog/accessibility.jpg",
    content: `
## Introduction

Accessibility ensures everyone can use your web applications, regardless of their abilities.

## Semantic HTML

Always use semantic HTML elements that convey meaning to assistive technologies.

## Keyboard Navigation

Ensure all interactive elements are keyboard accessible.

## ARIA Labels

Use ARIA labels to provide additional context when semantic HTML isn't sufficient.

## Conclusion

Building accessible websites benefits everyone and is the right thing to do.
    `,
  },
  {
    slug: "typescript-tips-tricks",
    title: "TypeScript Tips and Tricks for Developers",
    excerpt:
      "Level up your TypeScript skills with these practical tips and tricks.",
    date: "March 5, 2026",
    readTime: "5 min read",
    category: "TypeScript",
    image: "/images/blog/typescript.jpg",
    content: `
## Introduction

TypeScript adds type safety to JavaScript, making your code more robust and maintainable.

## Use Strict Mode

Enable strict mode in your tsconfig.json for maximum type safety.

## Leverage Type Inference

Let TypeScript infer types when possible instead of explicitly typing everything.

## Utility Types

Master utility types like Partial, Pick, and Omit to write more flexible code.

## Conclusion

These tips will help you write better TypeScript code and catch bugs early.
    `,
  },
  {
    slug: "git-workflow-for-teams",
    title: "Git Workflow Best Practices for Teams",
    excerpt:
      "Learn how to set up an efficient Git workflow for your development team.",
    date: "February 28, 2026",
    readTime: "6 min read",
    category: "DevOps",
    image: "/images/blog/git-workflow.jpg",
    content: `
## Introduction

A good Git workflow is essential for team collaboration and code quality.

## Branch Naming Convention

Use consistent branch names like feature/, bugfix/, and hotfix/.

## Pull Request Guidelines

Write clear PR descriptions and request reviews from relevant team members.

## Commit Messages

Write meaningful commit messages that explain the why, not just the what.

## Conclusion

A consistent Git workflow improves team productivity and code quality.
    `,
  },
]

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)
  if (!post) return { title: "Post Not Found" }
  return {
    title: `${post.title} | Jaymar Yecyec`,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = blogPosts.find((p) => p.slug === slug)
  
  if (!post) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <BlogPost post={post} />
      <Footer />
    </main>
  )
}
