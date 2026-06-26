import React, { useEffect, useState, useRef, useCallback } from "react";
import { HeroScene, SectionScene } from "@/components/ThreeScene";
import profilePhoto from "@assets/464085750_893463829420173_1626958450161354801_n_1777614015662.jpg";
import heroPhoto from "@assets/shihab2_1777614403149.jpg";
import projectPhotoshop from "@assets/project_photoshop.png";
import projectCanva from "@assets/project_canva.png";
import projectVideo from "@assets/project_video.png";
import boguraLogo from "@assets/bogura-polytechnic-institute-logo-png_seeklogo-440788_1782495059554.png";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { SiFacebook, SiWhatsapp, SiInstagram } from "react-icons/si";
import { ArrowRight, ExternalLink, ChevronDown, Terminal, Mail, Send, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Text3D = ({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) => {
  const letters = text.split("");
  return (
    <span className={className} style={{ display: "inline-block", perspective: "600px" }}>
      {letters.map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, rotateX: 90, y: 30, filter: "blur(6px)" }}
          animate={{ opacity: 1, rotateX: 0, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.55, delay: delay + i * 0.04, ease: [0.215, 0.61, 0.355, 1] }}
          style={{ display: "inline-block", transformOrigin: "top center", transformStyle: "preserve-3d" }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
};

const ScrollText3D = ({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) => {
  const words = text.split(" ");
  let globalIndex = 0;
  return (
    <span className={className} style={{ display: "inline" }}>
      {words.map((word, wi) => {
        const wordStart = globalIndex;
        globalIndex += word.length;
        return (
          <span key={wi} style={{ display: "inline-block", whiteSpace: "nowrap", overflow: "visible" }}>
            {word.split("").map((char, ci) => (
              <motion.span
                key={ci}
                initial={{ opacity: 0, y: 14, filter: "blur(3px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "0px" }}
                transition={{ duration: 0.45, delay: delay + (wordStart + ci) * 0.025, ease: [0.215, 0.61, 0.355, 1] }}
                style={{ display: "inline-block" }}
              >
                {char}
              </motion.span>
            ))}
            {wi < words.length - 1 && <span style={{ display: "inline-block" }}>&nbsp;</span>}
          </span>
        );
      })}
    </span>
  );
};

const WordReveal = ({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) => {
  const words = text.split(" ");
  return (
    <span className={className} style={{ display: "inline" }}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 12, filter: "blur(2px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "0px" }}
          transition={{ duration: 0.4, delay: delay + i * 0.045, ease: [0.215, 0.61, 0.355, 1] }}
          style={{ display: "inline-block", marginRight: "0.28em" }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
};

const SubheadReveal = ({ children, className, delay = 0 }: { children: string; className?: string; delay?: number }) => (
  <motion.span
    className={className}
    initial={{ opacity: 0, y: 10, filter: "blur(2px)" }}
    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
    viewport={{ once: true, margin: "0px" }}
    transition={{ duration: 0.4, delay, ease: [0.215, 0.61, 0.355, 1] }}
    style={{ display: "inline-block" }}
  >
    {children}
  </motion.span>
);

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

const SectionHeading = ({ children, index }: { children: string, index: string }) => (
  <div className="flex items-end gap-4 mb-12 md:mb-20">
    <SubheadReveal className="text-primary font-mono text-sm md:text-base" delay={0.05}>{index}</SubheadReveal>
    <h2 className="text-3xl md:text-5xl font-light tracking-tight text-foreground">
      <ScrollText3D text={children} delay={0.1} />
    </h2>
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
      style={{ transformOrigin: "left" }}
      className="h-px bg-border flex-grow mb-2 md:mb-3 ml-4 max-w-[200px]"
    />
  </div>
);

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <HeroScene />
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-blue-500/5 rounded-full blur-[150px]" />
      </div>
      
      <motion.div 
        style={{ y: y1, opacity }}
        className="container mx-auto px-4 sm:px-6 z-10 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-8 pt-24 md:pt-20 pb-12 md:pb-0"
      >
        {/* Text side */}
        <div className="flex flex-col items-start flex-1 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-3 mb-5 md:mb-6"
          >
            <Terminal className="w-4 h-4 md:w-5 md:h-5 text-primary" />
            <span className="font-mono text-primary tracking-wider uppercase text-xs md:text-sm">System initialized</span>
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tighter mb-5 md:mb-6">
            <Text3D text="Shihab Ahmed" delay={0.3} />
            <motion.span
              initial={{ opacity: 0, scale: 0, rotateZ: -30 }}
              animate={{ opacity: 1, scale: 1, rotateZ: 0 }}
              transition={{ duration: 0.5, delay: 1.0, ease: "backOut" }}
              className="text-primary inline-block"
            >.</motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.6 }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground font-light max-w-full md:max-w-lg leading-relaxed mb-8 md:mb-10"
          >
            <WordReveal text="Frontend Web Developer crafting precise, human-centric digital experiences with clean code and intuitive interfaces." delay={0.7} />
          </motion.p>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex items-center gap-6 md:gap-8"
          >
            <a href="#projects" className="group flex items-center gap-3 text-sm font-mono hover:text-primary transition-colors" data-testid="link-view-work">
              <span className="relative">
                View Work
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary transition-all group-hover:w-full"></span>
              </span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <div className="flex items-center gap-4">
              <a href="https://facebook.com/shihab.ahmed.056" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Facebook" data-testid="link-facebook-hero">
                <SiFacebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/shihab_ahmed_03?igsh=ZDI3bzRrangzZWxn" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Instagram" data-testid="link-instagram-hero">
                <SiInstagram className="w-5 h-5" />
              </a>
              <a href="https://wa.me/qr/W7L4XEHZAXLFO1" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="WhatsApp" data-testid="link-whatsapp-hero">
                <SiWhatsapp className="w-5 h-5" />
              </a>
              <a href="mailto:moniruzzamanshihab240@gmail.com" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Email" data-testid="link-email-hero">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Photo side */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="relative flex-shrink-0"
        >
          <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-primary/30 via-primary/10 to-transparent blur-xl" />
          {/* Floating photo wrapper */}
          <motion.div
            animate={{ y: [0, -14, 0], rotateZ: [0, 0.8, 0, -0.8, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="relative w-52 h-64 sm:w-64 sm:h-80 md:w-80 md:h-[420px] rounded-3xl overflow-hidden border border-primary/20"
            style={{ boxShadow: "0 0 40px rgba(245,158,11,0.15), 0 20px 60px rgba(0,0,0,0.5)" }}
          >
            <img
              src={heroPhoto}
              alt="Shihab Ahmed"
              className="w-full h-full object-cover object-center"
              data-testid="img-hero"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
          </motion.div>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 0.5 }}
            className="absolute -bottom-5 -left-5 bg-card border border-border rounded-xl px-4 py-3 backdrop-blur-sm"
          >
            <span className="font-mono text-xs text-primary">Frontend Developer</span>
          </motion.div>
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
    <section id="about" className="py-16 md:py-32 relative overflow-hidden">
      <SectionScene />
      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <SectionHeading index="01.">About</SectionHeading>
        
        <div className="grid md:grid-cols-2 gap-10 md:gap-24 items-center">
          <div className="space-y-6 text-lg text-muted-foreground font-light leading-relaxed">
            <p>
              <WordReveal text="I'm a Frontend Web Developer passionate about building beautiful, responsive, and user-friendly interfaces. I focus on writing clean, maintainable code that creates seamless digital experiences." delay={0} />
            </p>
            <p>
              <WordReveal text="I thrive at the intersection of design and development — translating ideas into pixel-perfect UIs with a strong emphasis on performance, accessibility, and thoughtful interaction design." delay={0.1} />
            </p>
            <div className="pt-4 flex items-center gap-4">
              <div className="flex flex-col">
                <motion.span
                  initial={{ opacity: 0, y: 20, rotateX: 40 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  style={{ display: "inline-block", transformOrigin: "bottom" }}
                  className="text-4xl text-foreground font-light"
                >3+</motion.span>
                <SubheadReveal className="font-mono text-xs text-primary uppercase tracking-wider mt-1" delay={0.3}>Years Exp</SubheadReveal>
              </div>
              <div className="w-px h-12 bg-border mx-4" />
              <div className="flex flex-col">
                <motion.span
                  initial={{ opacity: 0, y: 20, rotateX: 40 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.35 }}
                  style={{ display: "inline-block", transformOrigin: "bottom" }}
                  className="text-4xl text-foreground font-light"
                >Web</motion.span>
                <SubheadReveal className="font-mono text-xs text-primary uppercase tracking-wider mt-1" delay={0.45}>Focused</SubheadReveal>
              </div>
            </div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative flex justify-center"
          >
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl opacity-40" />
            <div className="relative">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-primary/40 via-transparent to-primary/10 blur-sm" />
              <motion.div
                animate={{ y: [0, -12, 0], rotateZ: [0, -0.6, 0, 0.6, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                className="relative w-64 h-72 sm:w-72 sm:h-80 md:w-80 md:h-96 rounded-2xl overflow-hidden border border-primary/20"
                style={{ boxShadow: "0 0 35px rgba(245,158,11,0.12), 0 20px 50px rgba(0,0,0,0.4)" }}
              >
                <img
                  src={profilePhoto}
                  alt="Shihab Ahmed"
                  className="w-full h-full object-cover object-top"
                  data-testid="img-profile"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              </motion.div>
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-4 -right-4 bg-card border border-border rounded-xl px-4 py-3 backdrop-blur-sm"
              >
                <span className="font-mono text-xs text-primary">Available for work</span>
              </motion.div>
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
      company: "CreativeFlow Agency",
      role: "Frontend Developer",
      period: "2023 — Present",
      description: "Building responsive, accessible web applications for clients across e-commerce, fintech, and SaaS. Led the migration of a legacy codebase to React + TypeScript, reducing bundle size by 35% and improving Lighthouse scores across the board.",
    },
    {
      company: "DevStudio BD",
      role: "Junior Frontend Developer",
      period: "2022 — 2023",
      description: "Developed pixel-perfect UI components from Figma designs using React and Tailwind CSS. Collaborated closely with designers and backend engineers to deliver polished user interfaces for 10+ client projects.",
    },
    {
      company: "Freelance",
      role: "Web Developer",
      period: "2021 — 2022",
      description: "Designed and developed personal websites, landing pages, and portfolios for small businesses and individuals. Sharpened skills in responsive design, CSS animations, and JavaScript.",
    }
  ];

  return (
    <section id="experience" className="py-16 md:py-32 relative">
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
                <SubheadReveal className="font-mono text-sm text-muted-foreground" delay={i * 0.05}>{exp.period}</SubheadReveal>
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                  <h3 className="text-xl md:text-2xl text-foreground font-medium">
                    <ScrollText3D text={exp.role} delay={0.05 + i * 0.05} />
                  </h3>
                  <span className="text-primary hidden md:inline">/</span>
                  <span className="text-lg text-muted-foreground">
                    <SubheadReveal delay={0.15 + i * 0.05}>{exp.company}</SubheadReveal>
                  </span>
                </div>
              </div>
              <div className="md:pl-[248px]">
                <p className="text-muted-foreground font-light leading-relaxed">
                  <WordReveal text={exp.description} delay={0.1 + i * 0.04} />
                </p>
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
      title: "Photoshop Design Works",
      description: "A collection of professional graphic design projects crafted in Adobe Photoshop — including brand identity packages, social media graphics, event posters, and promotional banners for local and international clients.",
      tech: ["Photoshop", "Photo Manipulation", "Brand Identity", "Print Design"],
      image: projectPhotoshop,
      link: "#"
    },
    {
      title: "Canva Creative Suite",
      description: "High-impact visual content designed using Canva — spanning Instagram reels covers, YouTube thumbnails, pitch decks, business card designs, and entire brand kits for small businesses and content creators.",
      tech: ["Canva", "Social Media", "Presentation Design", "Brand Kits"],
      image: projectCanva,
      link: "#"
    },
    {
      title: "Video Editing — CapCut",
      description: "Dynamic short-form and long-form video edits produced with CapCut — featuring smooth transitions, color grading, motion text, subtitles, and engaging reels for brands and personal content creators.",
      tech: ["CapCut", "Color Grading", "Motion Graphics", "Short-form Video"],
      image: projectVideo,
      link: "#"
    }
  ];

  return (
    <section id="projects" className="py-16 md:py-32 relative">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <SectionHeading index="03.">Selected Works</SectionHeading>
        
        <div className="space-y-16 md:space-y-32">
          {projects.map((project, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col ${i % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-16 items-center`}
            >
              <div
                className="w-full md:w-3/5 group relative"
                style={{ perspective: "900px" }}
                onMouseMove={e => {
                  const el = e.currentTarget.querySelector(".tilt-inner") as HTMLElement;
                  if (!el) return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
                  const y = ((e.clientX - rect.left) / rect.width - 0.5) * -14;
                  el.style.transform = `rotateX(${x}deg) rotateY(${y}deg) scale3d(1.03,1.03,1.03)`;
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget.querySelector(".tilt-inner") as HTMLElement;
                  if (el) el.style.transform = "rotateX(0deg) rotateY(0deg) scale3d(1,1,1)";
                }}
              >
                <div className="absolute inset-0 bg-primary/20 translate-x-4 translate-y-4 rounded-lg transition-transform group-hover:translate-x-2 group-hover:translate-y-2" />
                <div
                  className="tilt-inner relative aspect-video bg-card border border-border rounded-lg overflow-hidden"
                  style={{ transition: "transform 0.12s ease-out", transformStyle: "preserve-3d" }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    data-testid={`img-project-${i}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: "linear-gradient(135deg, rgba(245,158,11,0.08) 0%, transparent 50%, rgba(245,158,11,0.05) 100%)" }} />
                </div>
              </div>
              
              <div className="w-full md:w-2/5 space-y-6">
                <h3 className="text-2xl sm:text-3xl md:text-4xl text-foreground font-light">
                  <ScrollText3D text={project.title} delay={0.05} />
                </h3>
                <p className="text-muted-foreground font-light leading-relaxed">
                  <WordReveal text={project.description} delay={0.1} />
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

const Education = () => {
  const courses = [
    "C Programming",
    "Data Structures",
    "Computer Networks",
    "Database Management",
    "Web Development",
    "Operating Systems",
    "Digital Electronics",
    "Object-Oriented Programming",
  ];

  return (
    <section id="education" className="py-16 md:py-32 relative overflow-hidden">
      <SectionScene />
      <div className="absolute inset-0 bg-primary/5 skew-y-3 transform origin-bottom-left z-0" />
      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <SectionHeading index="04.">Education</SectionHeading>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Main card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-primary/20 translate-x-3 translate-y-3 rounded-2xl transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
            <div className="relative bg-card border border-border rounded-2xl p-5 sm:p-8 space-y-6">
              {/* Institute badge */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white border border-primary/20 flex items-center justify-center flex-shrink-0 overflow-hidden p-1">
                  <img src={boguraLogo} alt="Bogura Polytechnic Institute" className="w-full h-full object-contain" />
                </div>
                <div>
                  <SubheadReveal className="font-mono text-xs text-primary uppercase tracking-widest" delay={0.05}>Institute</SubheadReveal>
                  <p className="text-foreground font-light text-sm leading-snug">
                    <ScrollText3D text="Bogura Polytechnic Institute" delay={0.1} />
                  </p>
                </div>
              </div>

              <div className="h-px bg-border" />

              {/* Degree */}
              <div>
                <SubheadReveal className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-1" delay={0.1}>Degree</SubheadReveal>
                <h3 className="text-2xl text-foreground font-light">
                  <ScrollText3D text="Diploma in Engineering" delay={0.15} />
                </h3>
              </div>

              {/* Department */}
              <div>
                <SubheadReveal className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-1" delay={0.2}>Department</SubheadReveal>
                <p className="text-foreground">
                  <ScrollText3D text="Computer Science & Technology" delay={0.25} />
                  {" "}<span className="text-primary font-mono">(CST)</span>
                </p>
              </div>

              {/* Semester progress */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">Current Semester</p>
                  <span className="font-mono text-xs text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">5th Semester</span>
                </div>
                <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-primary rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: "62.5%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
                  />
                </div>
                <div className="flex justify-between mt-1">
                  <span className="font-mono text-xs text-muted-foreground">1st</span>
                  <span className="font-mono text-xs text-muted-foreground">8th (Final)</span>
                </div>
              </div>

              {/* Status */}
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <p className="font-mono text-xs text-primary">Currently Enrolled · In Progress</p>
              </div>
            </div>
          </motion.div>

          {/* Right: courses & info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="space-y-8"
          >
            <div>
              <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-4">Key Subjects</p>
              <div className="grid grid-cols-2 gap-3">
                {courses.map((course, i) => (
                  <motion.div
                    key={course}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    {course}
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6 space-y-4">
              <SubheadReveal className="font-mono text-xs text-muted-foreground uppercase tracking-wider" delay={0.05}>About the Program</SubheadReveal>
              <p className="text-sm text-muted-foreground font-light leading-relaxed">
                <WordReveal text="The 4-year Diploma in Computer Science & Technology at Bogura Polytechnic Institute provides hands-on training in programming, networking, database systems, and software development — preparing students for both industry roles and higher education." delay={0.1} />
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {["Bangladesh Technical Education Board", "BTEB", "4-Year Diploma"].map(tag => (
                <span key={tag} className="font-mono text-xs text-primary px-3 py-1 rounded-full border border-primary/20 bg-primary/5">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-16 md:py-32 relative">
      <div className="absolute inset-0 bg-primary/3 skew-y-2 transform origin-top-right z-0" />
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl relative z-10">
        <SectionHeading index="05.">Get In Touch</SectionHeading>

        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          {/* Left: info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <p className="text-lg text-muted-foreground font-light leading-relaxed">
              <WordReveal text="Have a project in mind, a question, or just want to say hello? Fill out the form or reach me directly — I'll get back to you as soon as possible." delay={0.05} />
            </p>

            <div className="space-y-5">
              <a href="mailto:moniruzzamanshihab240@gmail.com" className="flex items-center gap-4 group" data-testid="link-email-contact">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">Email</p>
                  <p className="text-foreground text-sm group-hover:text-primary transition-colors break-all">moniruzzamanshihab240@gmail.com</p>
                </div>
              </a>

              <a href="https://facebook.com/shihab.ahmed.056" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group" data-testid="link-facebook-contact">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <SiFacebook className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">Facebook</p>
                  <p className="text-foreground text-sm group-hover:text-primary transition-colors">shihab.ahmed.056</p>
                </div>
              </a>

              <a href="https://www.instagram.com/shihab_ahmed_03?igsh=ZDI3bzRrangzZWxn" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group" data-testid="link-instagram-contact">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <SiInstagram className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">Instagram</p>
                  <p className="text-foreground text-sm group-hover:text-primary transition-colors">@shihab_ahmed_03</p>
                </div>
              </a>

              <a href="https://wa.me/qr/W7L4XEHZAXLFO1" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group" data-testid="link-whatsapp-contact">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <SiWhatsapp className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">WhatsApp</p>
                  <p className="text-foreground text-sm group-hover:text-primary transition-colors">Message me directly</p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-12 border border-primary/20 rounded-2xl bg-primary/5"
              >
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-6">
                  <Send className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-light text-foreground mb-2">Message Sent!</h3>
                <p className="text-muted-foreground font-light">Thanks for reaching out. I'll get back to you soon.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" data-testid="form-contact">
                <div className="space-y-2">
                  <label className="font-mono text-xs text-muted-foreground uppercase tracking-wider">Your Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="John Doe"
                    className="w-full bg-card border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors text-sm"
                    data-testid="input-name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-mono text-xs text-muted-foreground uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    placeholder="john@example.com"
                    className="w-full bg-card border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors text-sm"
                    data-testid="input-email"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-mono text-xs text-muted-foreground uppercase tracking-wider">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    placeholder="Tell me about your project..."
                    className="w-full bg-card border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors text-sm resize-none"
                    data-testid="input-message"
                  />
                </div>
                <Button type="submit" className="w-full h-12 font-mono uppercase tracking-wider text-sm relative overflow-hidden group" data-testid="button-submit">
                  <span className="relative z-10 flex items-center gap-2">
                    <Send className="w-4 h-4" />
                    Send Message
                  </span>
                  <div className="absolute inset-0 bg-primary/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-8 border-t border-border">
    <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="font-mono text-xs text-muted-foreground">
        Designed & Built by Shihab Ahmed © {new Date().getFullYear()}
      </p>
      <div className="flex items-center gap-6">
        <a href="https://facebook.com/shihab.ahmed.056" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Facebook"><SiFacebook className="w-5 h-5" /></a>
        <a href="https://www.instagram.com/shihab_ahmed_03?igsh=ZDI3bzRrangzZWxn" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Instagram"><SiInstagram className="w-5 h-5" /></a>
        <a href="https://wa.me/qr/W7L4XEHZAXLFO1" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="WhatsApp"><SiWhatsapp className="w-5 h-5" /></a>
        <a href="mailto:moniruzzamanshihab240@gmail.com" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Email"><Mail className="w-5 h-5" /></a>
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="bg-background text-foreground min-h-screen selection:bg-primary/30 selection:text-primary">
      <Cursor />
      
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-50"
        style={{ scaleX }}
      />
      
      <nav className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-background/80 border-b border-border/50">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-mono text-xl font-bold tracking-tighter">S<span className="text-primary">.</span>A</div>
          <div className="hidden md:flex items-center gap-8 font-mono text-sm">
            <a href="#about" className="hover:text-primary transition-colors">01. About</a>
            <a href="#experience" className="hover:text-primary transition-colors">02. Experience</a>
            <a href="#projects" className="hover:text-primary transition-colors">03. Work</a>
            <a href="#education" className="hover:text-primary transition-colors">04. Education</a>
            <a href="#contact" className="hover:text-primary transition-colors">05. Contact</a>
          </div>
          <button
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg border border-primary/20 text-primary hover:bg-primary/10 transition-colors"
            onClick={() => setMobileMenuOpen(o => !o)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="md:hidden overflow-hidden border-t border-border/50 bg-background/95 backdrop-blur-xl"
            >
              <div className="container mx-auto px-6 py-4 flex flex-col gap-1">
                {[
                  { href: "#about", label: "01. About" },
                  { href: "#experience", label: "02. Experience" },
                  { href: "#projects", label: "03. Work" },
                  { href: "#education", label: "04. Education" },
                  { href: "#contact", label: "05. Contact" },
                ].map((item, i) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-mono text-sm py-3 px-4 rounded-lg hover:text-primary hover:bg-primary/5 transition-colors border-b border-border/20 last:border-0"
                  >
                    {item.label}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}