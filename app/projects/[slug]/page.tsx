import { notFound } from 'next/navigation'
import { projects } from '@/app/data/projects'

const projectModules: Record<string, () => Promise<{ default: React.ComponentType }>> = {
  'lumina': () => import('@/content/projects/lumina.mdx'),
  'kv-store': () => import('@/content/projects/kv-store.mdx'),
  'case-compass': () => import('@/content/projects/case-compass.mdx'),
  'finance-app': () => import('@/content/projects/finance-app.mdx'),
}

export function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }))
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projects.find(p => p.slug === slug)

  if (!project || !projectModules[slug]) notFound()

  const { default: Content } = await projectModules[slug]()

  return (
    <div className="mt-8 space-y-8">

      {/* Header */}
      <div className="space-y-3">
        <h1 className="text-2xl font-medium text-zinc-100">{project.name}</h1>
        <div className="flex gap-4">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-zinc-500 hover:text-zinc-200 transition-colors"
            >
              GitHub
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-zinc-500 hover:text-zinc-200 transition-colors"
            >
              Live
            </a>
          )}
        </div>
      </div>

      {/* Stack */}
      <div className="space-y-3">
        <h2 className="text-xs uppercase tracking-widest text-zinc-500">Stack</h2>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag, i) => (
            <span key={i} className="text-xs text-zinc-400 border border-zinc-700 rounded px-2 py-0.5">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* MDX content */}
      <div className="prose-custom">
        <Content />
      </div>

    </div>
  )
}
