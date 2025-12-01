import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import StatBadge from "@/components/StatBadge";
import TimelineItem from "@/components/TimelineItem";
import EfficiencySimulator from "@/components/EfficiencySimulator";
import Hero from "@/components/Hero";
import ArchitectureTabs from "@/components/ArchitectureTabs";
import BentoGrid from "@/components/BentoGrid";
import { Badge } from "@/components/ui/Badge";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <Hero />

        {/* Efficiency Simulator (The Hook) */}
        <Section id="efficiency-simulator" background="gray" className="relative z-20 pt-20 sm:pt-32 pb-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                AI Efficiency & Deployment Simulator
              </h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Interactive case study demonstrating how the Atlas Knowledge Brain optimizations (RAG, caching, smart routing) reduce LLM deployment cost and latency.
              </p>
            </div>

            <EfficiencySimulator />

            <div className="mt-8 text-center max-w-2xl mx-auto">
              <p className="text-sm text-slate-500">
                💡 This simulator uses real Atlas metrics to demonstrate how RAG architecture, semantic caching, and intelligent query routing deliver measurable efficiency gains.
              </p>
            </div>
          </div>
        </Section>

        {/* Context & Challenge */}
        <Section id="context">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                From "Where is that file?" to "Just ask Atlas."
              </h2>
              <p className="text-lg text-slate-600">
                A multinational operator with scattered knowledge needed a unified, secure AI assistant.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
                <h3 className="text-red-600 font-semibold mb-4 flex items-center">
                  <span className="bg-red-100 p-1 rounded mr-2">✗</span> Before
                </h3>
                <ul className="space-y-3 text-slate-600">
                  <li>Knowledge scattered across PDFs & chats</li>
                  <li>Hours wasted searching for documents</li>
                  <li>Inconsistent answers to customers</li>
                </ul>
              </div>
              <div className="bg-blue-50 p-8 rounded-2xl border border-blue-100">
                <h3 className="text-green-600 font-semibold mb-4 flex items-center">
                  <span className="bg-green-100 p-1 rounded mr-2">✓</span> After
                </h3>
                <ul className="space-y-3 text-slate-600">
                  <li>Unified AI assistant (Atlas)</li>
                  <li>Answers in ~1.2 seconds with citations</li>
                  <li>Role-based access control (RBAC)</li>
                </ul>
              </div>
            </div>
          </div>
        </Section>

        {/* Architecture Section */}
        <Section id="architecture" background="gray">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              How Atlas Works Under the Hood
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Built on a modern RAG architecture combining semantic search with strict access controls.
            </p>
          </div>
          <ArchitectureTabs />
        </Section>

        {/* Role & Roadmap (Bento Grid) */}
        <Section id="delivery">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              End-to-End Delivery & Role
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              From initial discovery to production hardening, managing the full lifecycle.
            </p>
          </div>
          <BentoGrid />
        </Section>

        {/* Impact & Learnings */}
        <Section id="impact" background="gray">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">
            Impact: Faster Answers, Safer Knowledge
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { label: "Internal Docs", value: "1.3k+", color: "text-blue-600" },
              { label: "Response Time", value: "~1.2s", color: "text-purple-600" },
              { label: "CSAT Score", value: "4.7/5", color: "text-green-600" },
              { label: "Auto-resolution", value: "~90%", color: "text-amber-600" },
            ].map((stat, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 text-center hover:shadow-md transition-shadow">
                <div className={`text-3xl font-bold ${stat.color} mb-2 font-mono`}>{stat.value}</div>
                <div className="text-sm text-slate-600 font-medium uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </Section>

        {/* Role Mapping */}
        <Section id="role-mapping">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Mapping to AI & LLM Services Role
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-slate-50 rounded-xl p-8 border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-4">What I Did in Atlas</h3>
                <ul className="space-y-3 text-slate-600 text-sm">
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">→</span>
                    Bridged business requirements and LLM/ML architecture design
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">→</span>
                    Owned end-to-end delivery from scoping to adoption
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">→</span>
                    Designed the Efficiency Simulator for ROI discussions
                  </li>
                </ul>
              </div>

              <div className="bg-blue-50 rounded-xl p-8 border border-blue-100">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Value for Client Projects</h3>
                <ul className="space-y-3 text-slate-600 text-sm">
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    Plan and manage enterprise LLM/ML services projects
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    Bring business-friendly simulators to early phases
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    Translate technical complexity into stakeholder value
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" background="gray">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Let's Talk</h2>
            <p className="text-lg text-slate-600 mb-8">
              Open to discussing architecture, delivery approach, or how this experience translates to AI & LLM Services work.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <a
                href="mailto:diego_salazar@outlook.com"
                className="inline-flex items-center justify-center px-6 py-3 rounded-md text-white bg-slate-900 hover:bg-slate-800 transition-colors font-medium shadow-lg shadow-slate-900/20"
              >
                Email Me
              </a>
              <a
                href="https://www.linkedin.com/in/dasalazarr/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 rounded-md transition-colors font-medium"
              >
                LinkedIn Profile
              </a>
            </div>
          </div>
        </Section>
      </main>

      <Footer />
    </>
  );
}
