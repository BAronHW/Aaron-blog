export type Progress = 'done' | 'inProgress'

export type Project = {
  id: number
  slug: string
  name: string
  description: string
  tags: string[]
  github?: string
  live?: string
  progress: Progress
}

export const projects: Project[] = [
  {
    id: 1,
    slug: 'lumina',
    name: 'Lumina',
    description: 'Agent tracing software for observing and debugging LLM agent behaviour.',
    tags: ['Scala', 'http4s', 'Circe', 'Skunk', 'React', 'TypeScript', 'Mantine'],
    github: 'https://github.com/BAronHW/Lumina',
    progress: 'inProgress',
  },
  {
    id: 2,
    slug: 'kv-store',
    name: 'KV Store',
    description: 'A key-value store with a lexer and top-down parser, built in C. Features a REPL with TTL, persistence, and chained hash map collision handling.',
    tags: ['C', 'Makefile', 'Lexer', 'Parser'],
    progress: 'inProgress',
  },
  {
    id: 3,
    slug: 'case-compass',
    name: 'Case Compass',
    description: 'Application for lawyers to track and search cases digitally, using embeddings and RAG for intelligent document retrieval.',
    tags: ['Node.js', 'React.js', 'Redis', 'BullMQ', 'RAG', 'AWS S3', 'JWT'],
    github: 'https://github.com/BAronHW/CaseCompass',
    progress: 'done',
  },
  {
    id: 4,
    slug: 'finance-app',
    name: 'Finance App',
    description: 'Personal banking app for students to track expenses, manage accounts, and visualise spending patterns.',
    tags: ['Next.js', 'TypeScript', 'GraphQL', 'Apollo', 'Firebase', 'PostgreSQL', 'Prisma', 'shadcn/ui'],
    github: 'https://github.com/BAronHW/Finance-App',
    progress: 'done',
  },
]
