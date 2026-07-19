import { useEffect, useState } from "react";
import {
  Mail,
  Shield,
  Bot,
  Mic,
  BarChart3,
  BookOpen,
  GraduationCap,
  Trophy,
  Terminal,
  ChevronDown,
  Brain,
  Code2,
  Server,
  Menu,
  X,
} from "lucide-react";

import phishingImg from "./assets/phishing-detector.png";
import chatbotImg from "./assets/cybersec-chatbot.png";
import jarvisImg from "./assets/jarvis-voice.png";
import sentimentImg from "./assets/sentiment-analysis.png";

const EMAIL = "aseemneupane30@gmail.com";
const GITHUB_URL = "https://github.com/ANeupane30";
const LINKEDIN_URL = "https://www.linkedin.com/in/aseem-neupane";

/* ─── Brand icons (dropped from lucide-react) ─── */
function GithubIcon({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-6.24 0-1.38.48-2.535 1.26-3.435-.12-.315-.54-1.605.12-3.34 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.74.24 3.03.12 3.34.78.9 1.26 2.055 1.26 3.435 0 4.92-2.805 5.94-5.475 6.24.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

/* ─── Reusable pieces ─── */
function SkillBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-mono bg-gradient-to-r from-cyan-500/10 to-green-500/10 border border-cyan-500/30 text-cyan-400 hover:border-cyan-400 hover:bg-cyan-500/20 transition-all duration-300 cursor-default">
      {children}
    </span>
  );
}

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  image: string;
  icon: React.ReactNode;
}

function ProjectCard({ title, description, technologies, image, icon }: ProjectCardProps) {
  return (
    <div className="group glass-card rounded-2xl p-6 border-glow transition-all duration-300 hover:transform hover:-translate-y-1">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500/20 to-green-500/20 text-cyan-400">
          {icon}
        </div>
        <h3 className="text-xl font-bold font-mono text-white">{title}</h3>
      </div>

      <div className="mb-4 rounded-xl overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700/50">
        <img
          src={image}
          alt={`${title} screenshot`}
          loading="lazy"
          className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <p className="text-gray-400 mb-4 leading-relaxed">{description}</p>

      <div className="flex flex-wrap gap-2">
        {technologies.map((tech) => (
          <span
            key={tech}
            className="px-2 py-1 text-xs font-mono bg-gray-800/50 rounded border border-gray-700 text-gray-300"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

interface EducationCardProps {
  degree: string;
  institution: string;
  field?: string;
  icon: React.ReactNode;
}

function EducationCard({ degree, institution, field, icon }: EducationCardProps) {
  return (
    <div className="glass-card rounded-xl p-6 border-glow transition-all duration-300">
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-lg bg-gradient-to-br from-cyan-500/20 to-green-500/20 text-cyan-400 flex-shrink-0">
          {icon}
        </div>
        <div>
          <h4 className="text-lg font-semibold text-white mb-1">{degree}</h4>
          {field && <p className="text-cyan-400 font-mono text-sm mb-1">{field}</p>}
          <p className="text-gray-400">{institution}</p>
        </div>
      </div>
    </div>
  );
}

/* ─── Data ─── */
const projects = [
  {
    title: "Phishing Detector for Gmail",
    icon: <Shield size={20} />,
    image: phishingImg,
    description:
      "Advanced email security system leveraging DistilBERT for real-time phishing detection. Deployed on Google Cloud Run with a sophisticated rule-based risk score engine for multi-layered threat analysis.",
    technologies: ["DistilBERT", "Google Cloud Run", "Python", "Risk Scoring"],
  },
  {
    title: "Cybersecurity Chatbot",
    icon: <Bot size={20} />,
    image: chatbotImg,
    description:
      "Intelligent security assistant powered by a fine-tuned 3B Qwen LLM. Features a comprehensive ethical-use policy layer ensuring responsible AI interactions for security guidance and threat analysis.",
    technologies: ["Qwen 3B", "LLM Fine-tuning", "Ethical AI", "Security"],
  },
  {
    title: "JARVIS Voice Assistant",
    icon: <Mic size={20} />,
    image: jarvisImg,
    description:
      "Advanced voice-controlled AI assistant featuring seamless STT/TTS pipelines and MCP server/client integration. Enables natural conversational interactions with real-time processing capabilities.",
    technologies: ["STT/TTS", "MCP Protocol", "Voice AI", "Real-time"],
  },
  {
    title: "Aspect-Based Sentiment Analysis",
    icon: <BarChart3 size={20} />,
    image: sentimentImg,
    description:
      "Comprehensive transformer benchmarking system for fine-grained sentiment extraction. Implements advanced aspect extraction algorithms with rigorous F1 evaluation metrics for accuracy assessment.",
    technologies: ["Transformers", "ABSA", "F1 Evaluation", "NLP"],
  },
];

const skillGroups = [
  {
    label: "LLM & NLP",
    icon: <Brain size={20} />,
    skills: ["Transformer Fine-tuning", "Prompt Engineering", "AI Safety Guardrails", "ABSA", "Sentiment Analysis", "Text Classification"],
  },
  {
    label: "Engineering & Deployment",
    icon: <Code2 size={20} />,
    skills: ["Python", "JavaScript", "SQL", "REST APIs", "Git", "Google Cloud Run", "Docker"],
  },
  {
    label: "Speech & Architecture",
    icon: <Server size={20} />,
    skills: ["STT/TTS Pipelines", "MCP Servers/Clients", "Real-time Systems", "Conversational AI", "System Design", "Microservices"],
  },
];

const learningItems = [
  {
    title: "No Bullshit Guide to Linear Algebra",
    description:
      "Deep diving into the mathematical foundations essential for understanding neural networks and machine learning algorithms.",
    tag: "Mathematics",
  },
  {
    title: "Dive into Deep Learning (d2l.ai)",
    description:
      "Comprehensive hands-on exploration of deep learning concepts with practical implementations and real-world applications.",
    tag: "Deep Learning",
  },
];

const education = [
  {
    degree: "Master of Information Technology",
    field: "Artificial Intelligence",
    institution: "Charles Darwin University",
  },
  {
    degree: "Bachelor of Networking",
    field: "Cybersecurity",
    institution: "Melbourne Institute of Technology",
  },
];

/* ─── Navigation ─── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#learning", label: "Learning" },
    { href: "#education", label: "Education" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass-card backdrop-blur-md" : ""}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#hero" className="text-xl font-bold font-mono gradient-text">
          {"<Aseem />"}
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.slice(0, -1).map((l) => (
            <a key={l.href} href={l.href} className="text-gray-400 hover:text-cyan-400 transition-colors font-mono text-sm">
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="hidden md:inline-flex px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-green-500 text-black font-mono text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Contact
          </a>
          <button
            className="text-gray-300 md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden glass-card backdrop-blur-md border-t border-white/10">
          <div className="flex flex-col gap-4 px-6 py-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="font-mono text-sm text-gray-300 hover:text-cyan-400 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

/* ─── Hero (ported from portfolio A: typewriter, scan-line, grid pattern) ─── */
function Hero() {
  const [typedText, setTypedText] = useState("");
  const fullText = "Machine Learning Engineer";

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setTypedText(fullText.slice(0, i + 1));
      i++;
      if (i >= fullText.length) clearInterval(timer);
    }, 60);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="grid-pattern scan-line relative flex min-h-screen items-center overflow-hidden pt-20">
      {/* Ambient glow blobs */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-cyan-500/5 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-20 h-[400px] w-[400px] rounded-full bg-green-500/5 blur-[120px]" />

      {/* Decorative particles */}
      <div className="pointer-events-none absolute left-[15%] top-[30%] h-1 w-1 animate-glow-pulse rounded-full bg-cyan-400/40" />
      <div className="pointer-events-none absolute left-[75%] top-[25%] h-1.5 w-1.5 animate-glow-pulse rounded-full bg-green-400/30" style={{ animationDelay: "1s" }} />
      <div className="pointer-events-none absolute left-[60%] top-[70%] h-1 w-1 animate-glow-pulse rounded-full bg-cyan-400/30" style={{ animationDelay: "2s" }} />
      <div className="pointer-events-none absolute left-[25%] top-[75%] h-1.5 w-1.5 animate-glow-pulse rounded-full bg-green-400/20" style={{ animationDelay: "0.5s" }} />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-32">
        <div className="max-w-3xl">
          {/* Status line */}
          <div className="mb-6 flex items-center gap-2">
            <span className="inline-block h-2 w-2 animate-glow-pulse rounded-full bg-green-400 shadow-[0_0_8px_rgba(0,255,136,0.6)]" />
            <span className="font-mono text-xs tracking-wider text-green-400/80">Available for opportunities</span>
          </div>

          <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Aseem Neupane
          </h1>

          {/* Typed role */}
          <div className="mt-3 flex items-center gap-2">
            <Terminal size={18} className="text-cyan-400" />
            <span className="font-mono text-lg font-semibold text-cyan-400 sm:text-xl md:text-2xl">
              {typedText}
              <span className="cursor-blink" />
            </span>
          </div>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg">
            Specializing in <span className="text-cyan-400 font-mono">secure AI design</span>,{" "}
            <span className="text-green-400 font-mono">LLM fine-tuning</span>, and{" "}
            <span className="text-cyan-400 font-mono">production-ready machine learning systems</span>.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="neon-btn">
              <GithubIcon size={18} /> GitHub
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="neon-btn neon-btn-green">
              <LinkedinIcon size={18} /> LinkedIn
            </a>
            <a href={`mailto:${EMAIL}`} className="neon-btn">
              <Mail size={18} /> Email
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown size={20} className="text-cyan-400/40" />
      </div>
    </section>
  );
}

/* ─── Main App ─── */
export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] relative overflow-x-hidden">
      <div className="matrix-bg" />
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl pointer-events-none" />

      <Navbar />
      <Hero />

      {/* Featured Projects */}
      <section id="projects" className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text font-mono">Featured Projects</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A collection of AI and cybersecurity projects showcasing production-ready machine learning systems.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((p) => (
              <ProjectCard key={p.title} {...p} />
            ))}
          </div>
        </div>
      </section>

      {/* Technical Skills */}
      <section id="skills" className="relative z-10 py-24 px-6 bg-gradient-to-b from-transparent via-gray-900/30 to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text font-mono">Technical Skills</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Expertise spanning AI/ML engineering, cybersecurity, and production system deployment.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {skillGroups.map((group) => (
              <div key={group.label} className="glass-card rounded-2xl p-8 border-glow">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-lg bg-gradient-to-br from-cyan-500/20 to-green-500/20 text-cyan-400">
                    {group.icon}
                  </div>
                  <h3 className="text-xl font-bold font-mono text-white">{group.label}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <SkillBadge key={skill}>{skill}</SkillBadge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Continuous Learning */}
      <section id="learning" className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text font-mono">In the Lab</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Continuous learning and self-study to stay at the forefront of AI and cybersecurity.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {learningItems.map((item) => (
              <div key={item.title} className="glass-card rounded-xl p-6 border-glow flex items-start gap-4">
                <div className="p-3 rounded-lg bg-gradient-to-br from-cyan-500/20 to-green-500/20 text-cyan-400 flex-shrink-0">
                  <BookOpen size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2">{item.title}</h4>
                  <p className="text-gray-400 text-sm mb-3">{item.description}</p>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 text-xs font-mono bg-green-500/10 text-green-400 rounded">In Progress</span>
                    <span className="text-xs text-gray-500">{item.tag}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Achievements */}
      <section id="education" className="relative z-10 py-24 px-6 bg-gradient-to-b from-transparent via-gray-900/30 to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text font-mono">Education & Achievements</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Academic background and recognition in AI and cybersecurity fields.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {education.map((edu) => (
              <EducationCard key={edu.degree} {...edu} icon={<GraduationCap size={24} />} />
            ))}
          </div>

          <div className="glass-card rounded-2xl p-8 border-glow max-w-3xl mx-auto">
            <div className="flex items-start gap-4">
              <div className="p-4 rounded-xl bg-gradient-to-br from-yellow-500/20 to-orange-500/20 text-yellow-400 flex-shrink-0">
                <Trophy size={32} />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 text-sm font-mono bg-yellow-500/10 text-yellow-400 rounded-full border border-yellow-500/30">
                    Honourable Mention
                  </span>
                  <span className="text-gray-500 font-mono text-sm">GovHack 2025</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">AI-Driven Public Data Solution</h3>
                <p className="text-gray-400 leading-relaxed">
                  Recognized for developing an innovative AI-powered solution that leverages public government data to
                  provide actionable insights. The project demonstrated practical applications of machine learning in
                  civic technology and data transparency.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative z-10 py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text font-mono">Let's Connect</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Interested in collaborating on AI and cybersecurity projects? I'm always open to discussing new
            opportunities and innovative ideas.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`mailto:${EMAIL}`}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-green-500 text-black font-mono font-semibold hover:opacity-90 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/25 flex items-center justify-center gap-2"
            >
              <Mail size={18} />
              Send Email
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl glass-card border border-cyan-500/30 text-cyan-400 font-mono font-semibold hover:border-cyan-400 hover:bg-cyan-500/10 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <LinkedinIcon size={18} />
              LinkedIn
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl glass-card border border-cyan-500/30 text-cyan-400 font-mono font-semibold hover:border-cyan-400 hover:bg-cyan-500/10 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <GithubIcon size={18} />
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 px-6 border-t border-gray-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 font-mono text-sm">
            &copy; {new Date().getFullYear()} Aseem Neupane
          </p>
          <div className="flex items-center gap-6">
            <a href="#projects" className="text-gray-500 hover:text-cyan-400 transition-colors font-mono text-sm">Projects</a>
            <a href="#skills" className="text-gray-500 hover:text-cyan-400 transition-colors font-mono text-sm">Skills</a>
            <a href="#education" className="text-gray-500 hover:text-cyan-400 transition-colors font-mono text-sm">Education</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
