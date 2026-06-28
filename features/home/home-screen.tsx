import { Building2, Send, FileText, Library, MessagesSquare } from 'lucide-react'

const TOOLS = [
  {
    icon: Building2,
    title: 'Dream Company Finder',
    desc: 'Turn your profile into a market-level read, a company matrix, target roles, and a career roadmap.',
  },
  {
    icon: Send,
    title: 'Outreach Generator',
    desc: 'Tailored LinkedIn messages and emails for a target company, person, and intent.',
  },
  {
    icon: FileText,
    title: 'CV Optimizer',
    desc: 'Score your CV against a job description with section-by-section expert feedback.',
  },
  {
    icon: Library,
    title: 'CV Library',
    desc: 'A persistent, per-user CV knowledge base that grounds the rest of the tools.',
  },
  {
    icon: MessagesSquare,
    title: 'Interview Prep',
    desc: 'Live mock interviews with per-answer scoring and an evidence-grounded coach.',
  },
]

export function HomeScreen() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <section className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-serif font-bold text-primary">
          Accelerate your career
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Five AI-powered tools to find your dream company, reach the right people,
          sharpen your CV, and ace the interview.
        </p>
      </section>

      <section className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {TOOLS.map((tool) => (
          <div
            key={tool.title}
            className="rounded-xl border border-border bg-card p-6 shadow-sm"
          >
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <tool.icon className="w-5 h-5 text-secondary" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-card-foreground">
              {tool.title}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">{tool.desc}</p>
            <span className="mt-4 inline-block text-xs font-medium text-muted-foreground">
              Coming soon
            </span>
          </div>
        ))}
      </section>
    </main>
  )
}
