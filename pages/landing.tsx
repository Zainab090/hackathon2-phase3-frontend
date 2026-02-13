import { useRouter } from 'next/router';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-neutral-950 text-white">

      {/* Hero */}
      <section className="px-6 pt-32 pb-24 text-center relative overflow-hidden">
        <div className="absolute w-[600px] h-[600px] bg-teal-500/20 blur-[150px] rounded-full top-[-20%] left-1/2 -translate-x-1/2"></div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Organize Work.  
            <span className="text-teal-400"> Execute Better.</span>
          </h1>

          <p className="mt-6 text-neutral-400 text-lg">
            TaskForge is a modern productivity workspace with built-in AI assistance.
            Plan smarter. Move faster. Stay focused.
          </p>

          <div className="mt-10 flex justify-center gap-4">
            <button
              onClick={() => router.push('/signup')}
              className="px-6 py-3 bg-teal-500 text-black rounded-lg font-medium hover:bg-teal-400 transition flex items-center gap-2"
            >
              Get Started <ArrowRight className="h-4 w-4" />
            </button>

            <button
              onClick={() => router.push('/signin')}
              className="px-6 py-3 border border-neutral-700 rounded-lg text-neutral-300 hover:border-teal-400 transition"
            >
              Sign In
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-24 border-t border-neutral-800">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-12">

          <Feature
            title="Smart Task Tracking"
            description="Create, edit, and organize your tasks with a clean, distraction-free interface."
          />

          <Feature
            title="AI Assistant"
            description="Use natural language to create, update, and manage tasks instantly."
          />

          <Feature
            title="Real-Time Sync"
            description="Your workspace updates instantly so you stay aligned and productive."
          />
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 text-center border-t border-neutral-800">
        <Sparkles className="h-10 w-10 text-teal-400 mx-auto mb-6" />
        <h2 className="text-3xl font-semibold">
          Ready to upgrade your workflow?
        </h2>
        <button
          onClick={() => router.push('/signup')}
          className="mt-8 px-8 py-3 bg-teal-500 text-black rounded-lg font-medium hover:bg-teal-400 transition"
        >
          Start Your Workspace
        </button>
      </section>
    </div>
  );
}

function Feature({ title, description }: { title: string; description: string }) {
  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 hover:border-teal-400 transition">
      <CheckCircle2 className="h-6 w-6 text-teal-400 mb-4" />
      <h3 className="text-lg font-medium mb-2">{title}</h3>
      <p className="text-neutral-400 text-sm">{description}</p>
    </div>
  );
}
