import React, { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { SiTypescript, SiReact, SiNodedotjs, SiPython, SiGo, SiPostgresql, SiDocker, SiGraphql, SiNextdotjs, SiRust } from "react-icons/si";
import { Github, Linkedin, Twitter, Mail, ArrowRight, ExternalLink, ChevronDown, Terminal, Cloud } from "lucide-react";
import { Button } from "@/components/ui/button";

const Cursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName.toLowerCase() === 'a' || target.tagName.toLowerCase() === 'button' || target.closest('button') || target.closest('a')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-primary/50 pointer-events-none z-50 hidden md:block mix-blend-difference"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.5 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-primary pointer-events-none z-50 hidden md:block mix-blend-difference"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          scale: isHovering ? 0 : 1,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.1 }}
      />
    </>
  );
};

const SectionHeading = ({ children, index }: { children: React.ReactNode, index: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    className="flex items-end gap-4 mb-12 md:mb-20"
  >
    <span className="text-primary font-mono text-sm md:text-base">{index}</span>
    <h2 className="text-3xl md:text-5xl font-light tracking-tight text-foreground">{children}</h2>
    <div className="h-px bg-border flex-grow mb-2 md:mb-3 ml-4 max-w-[200px]" />
  </motion.div>
);

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-blue-500/10 rounded-full blur-[150px]" />
      </div>
      
      <motion.div 
        style={{ y: y1, opacity }}
        className="container mx-auto px-6 z-10 flex flex-col items-start"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-3 mb-6"
        >
          <Terminal className="w-5 h-5 text-primary" />
          <span className="font-mono text-primary tracking-wider uppercase text-sm">System initialized</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tighter mb-6"
        >
          Alex Chen<span className="text-primary">.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-xl md:text-3xl text-muted-foreground font-light max-w-2xl leading-relaxed mb-10"
        >
          Full-Stack Engineer & Creative Technologist crafting precise, human-centric digital experiences.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex items-center gap-6"
        >
          <a href="#projects" className="group flex items-center gap-3 text-sm font-mono hover:text-primary transition-colors" data-testid="link-view-work">
            <span className="relative">
              View Work
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary transition-all group-hover:w-full"></span>
            </span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Scroll</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }} 
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <SectionHeading index="01.">About</SectionHeading>
        
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-6 text-lg text-muted-foreground font-light leading-relaxed"
          >
            <p>
              I build robust backend systems that power refined, cinematic frontends. Based in San Francisco, I've spent the last 7+ years bridging the gap between rigorous engineering and intentional design.
            </p>
            <p>
              My approach treats code not just as logic, but as a medium for crafting experiences. Whether optimizing complex database queries or micro-interactions, the goal remains the same: profound simplicity.
            </p>
            <div className="pt-4 flex items-center gap-4">
              <div className="flex flex-col">
                <span className="text-4xl text-foreground font-light">7+</span>
                <span className="font-mono text-xs text-primary uppercase tracking-wider mt-1">Years Exp</span>
              </div>
              <div className="w-px h-12 bg-border mx-4" />
              <div className="flex flex-col">
                <span className="text-4xl text-foreground font-light">SF</span>
                <span className="font-mono text-xs text-primary uppercase tracking-wider mt-1">Location</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative"
          >
            <div className="aspect-square bg-muted rounded-full opacity-10 absolute inset-0 blur-3xl" />
            <div className="relative border border-border bg-card/50 backdrop-blur-sm p-8 rounded-2xl">
              <Terminal className="w-6 h-6 text-muted-foreground mb-6" />
              <div className="font-mono text-sm space-y-3">
                <p><span className="text-primary">const</span> <span className="text-foreground">developer</span> = {'{'}</p>
                <p className="pl-4">name: <span className="text-green-400">'Alex Chen'</span>,</p>
                <p className="pl-4">focus: [<span className="text-green-400">'Architecture'</span>, <span className="text-green-400">'UX'</span>, <span className="text-green-400">'Performance'</span>],</p>
                <p className="pl-4">coffee: <span className="text-primary">true</span>,</p>
                <p className="pl-4">status: <span className="text-green-400">'Building'</span></p>
                <p>{'};'}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Experience = () => {
  const experiences = [
    {
      company: "Nexus",
      role: "Staff Engineer",
      period: "2021 — Present",
      description: "Led architecture for a real-time collaborative canvas scaling to 1M+ MAU. Migrated monolith to Go microservices, reducing latency by 40%. Mentored team of 6 engineers.",
    },
    {
      company: "Aether Labs",
      role: "Senior Full-Stack Developer",
      period: "2018 — 2021",
      description: "Architected a multi-tenant SaaS platform using React, Node.js, and PostgreSQL. Implemented complex data visualization pipelines and an automated CI/CD workflow.",
    },
    {
      company: "Vertex",
      role: "Software Engineer",
      period: "2016 — 2018",
      description: "Developed core features for internal CRM tools. Championed the adoption of TypeScript across the frontend codebase.",
    }
  ];

  return (
    <section id="experience" className="py-32 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <SectionHeading index="02.">Experience</SectionHeading>
        
        <div className="space-y-12">
          {experiences.map((exp, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="hidden md:block absolute left-[-32px] top-2 w-2 h-2 rounded-full bg-primary" />
              <div className="md:hidden absolute left-0 top-2 w-2 h-2 rounded-full bg-primary" />
              {i !== experiences.length - 1 && (
                <div className="absolute left-[3px] md:left-[-29px] top-6 bottom-[-40px] w-px bg-border" />
              )}
              
              <div className="grid md:grid-cols-[200px_1fr] gap-4 md:gap-12 items-baseline mb-4">
                <div className="font-mono text-sm text-muted-foreground">{exp.period}</div>
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                  <h3 className="text-2xl text-foreground font-medium">{exp.role}</h3>
                  <span className="text-primary hidden md:inline">/</span>
                  <span className="text-lg text-muted-foreground">{exp.company}</span>
                </div>
              </div>
              <div className="md:pl-[248px]">
                <p className="text-muted-foreground font-light leading-relaxed">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "Chroma",
      description: "A generative color system for UI designers. Built with a Rust-based Wasm core for real-time color space calculations, wrapped in a meticulously crafted React interface.",
      tech: ["React", "Rust", "Wasm", "Framer Motion"],
      link: "#"
    },
    {
      title: "Lumina Data",
      description: "Enterprise analytics dashboard focused on sub-second queries over massive datasets. Implemented custom WebGL charts for rendering millions of data points smoothly.",
      tech: ["TypeScript", "Go", "PostgreSQL", "WebGL"],
      link: "#"
    },
    {
      title: "Sequence",
      description: "Minimalist task orchestrator with an offline-first architecture. Uses CRDTs for seamless multi-device sync without conflict resolution headaches.",
      tech: ["Next.js", "GraphQL", "IndexedDB", "Node.js"],
      link: "#"
    }
  ];

  return (
    <section id="projects" className="py-32 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <SectionHeading index="03.">Selected Works</SectionHeading>
        
        <div className="space-y-32">
          {projects.map((project, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col ${i % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-16 items-center`}
            >
              <div className="w-full md:w-3/5 group relative">
                <div className="absolute inset-0 bg-primary/20 translate-x-4 translate-y-4 rounded-lg transition-transform group-hover:translate-x-2 group-hover:translate-y-2" />
                <div className="relative aspect-video md:aspect-[4/3] bg-card border border-border rounded-lg overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-border/10 to-transparent" />
                  <span className="font-mono text-muted-foreground/30 text-8xl font-bold">{i + 1}</span>
                </div>
              </div>
              
              <div className="w-full md:w-2/5 space-y-6">
                <h3 className="text-3xl md:text-4xl text-foreground font-light">{project.title}</h3>
                <p className="text-muted-foreground font-light leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  {project.tech.map(t => (
                    <span key={t} className="font-mono text-xs text-primary px-3 py-1 rounded-full border border-primary/20 bg-primary/5">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="pt-4">
                  <a href={project.link} className="inline-flex items-center gap-2 text-sm hover:text-primary transition-colors" data-testid={`link-project-${i}`}>
                    <ExternalLink className="w-4 h-4" />
                    <span className="font-mono uppercase tracking-wider">View Project</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skills = [
    { name: "TypeScript", icon: SiTypescript },
    { name: "React", icon: SiReact },
    { name: "Node.js", icon: SiNodedotjs },
    { name: "Python", icon: SiPython },
    { name: "Go", icon: SiGo },
    { name: "PostgreSQL", icon: SiPostgresql },
    { name: "AWS", icon: Cloud },
    { name: "Docker", icon: SiDocker },
    { name: "GraphQL", icon: SiGraphql },
    { name: "Next.js", icon: SiNextdotjs },
    { name: "Rust", icon: SiRust },
  ];

  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 skew-y-3 transform origin-bottom-left z-0" />
      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <SectionHeading index="04.">Arsenal</SectionHeading>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex flex-col items-center justify-center p-6 bg-card border border-border rounded-xl hover:border-primary/50 hover:bg-primary/5 transition-all group cursor-default"
            >
              <skill.icon className="w-8 h-8 mb-4 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="font-mono text-xs text-foreground group-hover:text-primary transition-colors">{skill.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 relative">
      <div className="container mx-auto px-6 max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="font-mono text-sm text-primary mb-4 block">05. What's Next?</span>
          <h2 className="text-4xl md:text-6xl font-light text-foreground mb-8">Get In Touch</h2>
          <p className="text-lg text-muted-foreground font-light mb-12 max-w-xl mx-auto">
            Whether you have a question, a project proposition, or just want to say hi, I'll try my best to get back to you. My inbox is always open.
          </p>
          <Button size="lg" className="h-14 px-8 text-base font-mono uppercase tracking-wider rounded-none relative overflow-hidden group" asChild data-testid="button-contact">
            <a href="mailto:alex@example.com">
              <span className="relative z-10">Say Hello</span>
              <div className="absolute inset-0 bg-primary/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-8 border-t border-border">
    <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="font-mono text-xs text-muted-foreground">
        Designed & Built by Alex Chen © {new Date().getFullYear()}
      </p>
      <div className="flex items-center gap-6">
        <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="GitHub"><Github className="w-5 h-5" /></a>
        <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="LinkedIn"><Linkedin className="w-5 h-5" /></a>
        <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Twitter"><Twitter className="w-5 h-5" /></a>
      </div>
    </div>
  </footer>
);

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-background text-foreground min-h-screen selection:bg-primary/30 selection:text-primary">
      <Cursor />
      
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-50"
        style={{ scaleX }}
      />
      
      <nav className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-background/80 border-b border-border/50">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-mono text-xl font-bold tracking-tighter">A<span className="text-primary">.</span>C</div>
          <div className="hidden md:flex items-center gap-8 font-mono text-sm">
            <a href="#about" className="hover:text-primary transition-colors">01. About</a>
            <a href="#experience" className="hover:text-primary transition-colors">02. Experience</a>
            <a href="#projects" className="hover:text-primary transition-colors">03. Work</a>
            <a href="#skills" className="hover:text-primary transition-colors">04. Arsenal</a>
            <a href="#contact" className="hover:text-primary transition-colors">05. Contact</a>
          </div>
          <Button variant="outline" size="sm" className="md:hidden font-mono text-xs border-primary/20 text-primary">Menu</Button>
        </div>
      </nav>

      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}