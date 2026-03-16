import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Layers, Cpu, Globe } from 'lucide-react';

export default function LandingPage({ onStart }: { onStart: () => void }) {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white/20 font-sans">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 p-6 flex justify-between items-center z-50 bg-black/50 backdrop-blur-md border-b border-white/5">
        <div className="font-serif text-xl tracking-[0.2em] uppercase">
          Architeq
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-medium text-white/60">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
        </nav>
        <button onClick={onStart} className="text-sm font-medium bg-white text-black px-5 py-2 rounded-full hover:bg-white/90 transition-colors">
          Get Started
        </button>
      </header>

      {/* Hero */}
      <section className="pt-40 pb-20 px-6 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-white/80 mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Gemini 3.1 Pro Integration Live
          </div>
          <h1 className="font-serif text-5xl md:text-7xl font-light tracking-tight leading-tight mb-6">
            Production-ready architecture, <br />
            <span className="italic text-white/70">in seconds.</span>
          </h1>
          <p className="text-white/50 text-lg md:text-xl mb-10 font-light max-w-2xl mx-auto">
            Stop guessing your system design. Describe your app idea and let our elite AI architect generate a comprehensive, scalable technical blueprint.
          </p>
          <button onClick={onStart} className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black hover:bg-white/90 transition-all font-medium tracking-wide uppercase text-sm">
            Start Architecting <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6 border-t border-white/5 bg-white/[0.02]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-light mb-4">Everything you need to build</h2>
            <p className="text-white/50">Comprehensive reports designed for engineering teams.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Layers, title: "System Design", desc: "High-level architecture, component diagrams, and data flow." },
              { icon: Cpu, title: "Tech Stack", desc: "Optimal framework and database selection with detailed justifications." },
              { icon: Globe, title: "Deployment", desc: "CI/CD pipelines, Docker strategies, and cloud provider steps." }
            ].map((f, i) => (
              <div key={i} className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <f.icon className="w-8 h-8 text-white/70 mb-6" />
                <h3 className="text-xl font-medium mb-3">{f.title}</h3>
                <p className="text-white/50 font-light leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-light mb-4">Simple, transparent pricing</h2>
            <p className="text-white/50">Start for free, upgrade when you need more power.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* Free Tier */}
            <div className="p-8 rounded-3xl border border-white/10 bg-black">
              <h3 className="text-2xl font-light mb-2">Hobby</h3>
              <div className="text-4xl font-serif mb-6">$0<span className="text-lg text-white/40 font-sans">/mo</span></div>
              <ul className="space-y-4 mb-8">
                {['3 projects per month', 'Standard AI models', 'Markdown export'].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/70 font-light">
                    <CheckCircle2 className="w-5 h-5 text-white/30" /> {feature}
                  </li>
                ))}
              </ul>
              <button onClick={onStart} className="w-full py-3 rounded-full border border-white/20 hover:bg-white hover:text-black transition-colors font-medium">
                Get Started
              </button>
            </div>
            {/* Pro Tier */}
            <div className="p-8 rounded-3xl border border-white/20 bg-white/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-white text-black text-xs font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">Popular</div>
              <h3 className="text-2xl font-light mb-2">Pro</h3>
              <div className="text-4xl font-serif mb-6">$29<span className="text-lg text-white/40 font-sans">/mo</span></div>
              <ul className="space-y-4 mb-8">
                {['Unlimited projects', 'Gemini 3.1 Pro access', 'Priority generation speed', 'Commercial use license'].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/90 font-light">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" /> {feature}
                  </li>
                ))}
              </ul>
              <button onClick={onStart} className="w-full py-3 rounded-full bg-white text-black hover:bg-white/90 transition-colors font-medium">
                Upgrade to Pro
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center border-t border-white/5 text-white/30 text-sm">
        <p>© {new Date().getFullYear()} Architeq. All rights reserved.</p>
      </footer>
    </div>
  );
}
