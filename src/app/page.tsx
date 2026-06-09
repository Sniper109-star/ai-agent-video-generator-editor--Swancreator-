import Link from 'next/link'
import { Video, Bot, Zap, Sparkles, ArrowRight } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
            AI Video Studio
          </h1>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
            Professional video editing with AI-powered generation, face and body editing, and cinematic effects
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <FeatureCard
            icon={Video}
            title="AI Video Generation"
            description="Generate cinematic videos from text prompts with realistic human avatars"
          />
          <FeatureCard
            icon={Bot}
            title="Face Editor"
            description="Realistic face editing, expression transfer, and avatar generation"
          />
          <FeatureCard
            icon={Zap}
            title="Body Editor"
            description="Full body morphing, pose transfer, and clothing swap"
          />
        </div>

        <div className="text-center">
          <Link
            href="/editor"
            className="inline-flex items-center gap-2 px-8 py-4 bg-purple-600 rounded-lg font-medium text-lg hover:bg-purple-700 transition-colors"
          >
            Start Editing
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </main>
  )
}

function FeatureCard({ icon: Icon, title, description }: { icon: any; title: string; description: string }) {
  return (
    <div className="p-6 bg-neutral-900 rounded-xl border border-neutral-800 hover:border-purple-600 transition-colors">
      <Icon className="w-12 h-12 text-purple-500 mb-4" />
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-neutral-400">{description}</p>
    </div>
  )
}
