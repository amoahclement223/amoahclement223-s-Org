import { useEffect, useRef, useState, useMemo, ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Send, X, Phone, Mail, Instagram, Twitter, MessageSquare, ArrowDown, ChevronRight, Share2, Music, Ghost } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = [
  'hero', 'about', 'mission', 'vision', 'services', 'infra', 'biotech', 'logistics', 'engineering', 'energy', 
  'resource', 'autonomous', 'quantum', 'orbital', 'venturer', 'oceanic',
  'deepcore', 'synapse', 'celestial', 'chrono', 'stellar', 'plasma', 'contact'
];

// --- Components ---

const TextReveal = ({ children, className = "" }: { children: ReactNode, className?: string, key?: any }) => {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "100%" }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
};

const AboutSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  return (
    <section id="about" ref={sectionRef} className="relative min-h-screen bg-[#050505] flex flex-col justify-center px-8 md:px-24 py-32 overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
        <div className="w-full h-full border-l border-white/5 flex items-center justify-center">
          <div className="w-96 h-96 border border-white/5 rounded-full animate-pulse" />
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto w-full">
        {/* Main Brand Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
          <div className="space-y-12">
            <div className="inline-block px-4 py-2 bg-white/5 border border-white/10 rounded-sm">
              <span className="text-[9px] uppercase tracking-[0.5em] font-bold text-zinc-500">
                PROLOGUE // THE_LUCID_IDENTITY
              </span>
            </div>
            
            <TextReveal>
              <h2 className="font-display text-5xl md:text-8xl uppercase tracking-tighter leading-[0.85] text-white">
                Global <span className="text-glass">Industrial</span> Intelligence.
              </h2>
            </TextReveal>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-zinc-400 text-lg md:text-xl leading-relaxed font-sans max-w-xl"
            >
              Qwame Lucid Systems (QLS) is a premier industrial holding collective specializing in the deployment of high-velocity synthetic frameworks. We bridge the gap between terrestrial constraints and digital expansion.
            </motion.p>
            
            <div className="grid grid-cols-2 gap-8 border-t border-white/5 pt-12 max-w-sm">
              <div>
                <span className="block font-display text-4xl text-white mb-2">12+</span>
                <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Primary Clusters</span>
              </div>
              <div>
                <span className="block font-display text-4xl text-white mb-2">400%</span>
                <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Operational Alpha</span>
              </div>
            </div>

            <div className="pt-8">
              <button 
                onClick={() => document.getElementById('mission')?.scrollIntoView({ behavior: 'smooth' })}
                className="group flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] font-black text-white hover:text-emerald-500 transition-colors"
              >
                Explore Mission <ArrowDown className="w-4 h-4 -rotate-90 group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>
          
          <div className="relative aspect-[4/5] md:aspect-square bg-zinc-900 overflow-hidden rounded-sm group shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
              alt="Lucid HQ" 
              className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8">
              <span className="block font-mono text-[9px] text-zinc-500 mb-1 tracking-widest">COORD: 28.5333° N, 34.8333° E</span>
              <span className="block font-bold text-xs tracking-[0.3em] uppercase text-white">Citadel Alpha</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const MissionSection = () => (
  <section id="mission" className="relative h-screen bg-[#060606] flex items-center justify-center px-8 md:px-24">
    <div className="absolute inset-0 opacity-5">
      <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-500/20 via-transparent to-transparent" />
    </div>
    <div className="max-w-4xl text-center space-y-12">
      <TextReveal className="inline-block">
        <span className="text-[10px] uppercase tracking-[0.8em] text-emerald-500 font-black">// CORE_MISSION</span>
      </TextReveal>
      <h2 className="font-display text-6xl md:text-9xl uppercase tracking-tighter text-white leading-none">
        <TextReveal>Systemic</TextReveal> 
        <TextReveal className="text-glass mt-2">Integrity</TextReveal>
      </h2>
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="text-zinc-400 text-xl md:text-2xl font-sans tracking-tight leading-relaxed mx-auto max-w-2xl italic"
      >
        "To provide unyielding digital and physical foundations for the world's most critical enterprises, ensuring the pulse of innovation remains steady through redundant, adaptive infrastructure."
      </motion.p>
      <div className="flex flex-col items-center gap-12 pt-8">
        <div className="w-px h-24 bg-gradient-to-b from-emerald-500/50 to-transparent" />
        <button 
          onClick={() => document.getElementById('vision')?.scrollIntoView({ behavior: 'smooth' })}
          className="group flex flex-col items-center gap-4 text-[10px] uppercase tracking-[0.6em] font-black text-emerald-500/60 hover:text-emerald-500 transition-colors"
        >
          Vision Flow
          <ArrowDown className="w-5 h-5 animate-bounce" />
        </button>
      </div>
    </div>
  </section>
);

const VisionSection = () => (
  <section id="vision" className="relative h-screen bg-[#050505] flex items-center justify-center px-8 md:px-24">
    <div className="absolute inset-0 opacity-5">
      <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent" />
    </div>
    <div className="max-w-4xl text-center space-y-12">
      <TextReveal className="inline-block">
        <span className="text-[10px] uppercase tracking-[0.8em] text-blue-500 font-black">// THE_VISION</span>
      </TextReveal>
      <h2 className="font-display text-6xl md:text-9xl uppercase tracking-tighter text-white leading-none">
        <TextReveal>Synthetic</TextReveal>
        <TextReveal className="text-glass mt-2">Horizon</TextReveal>
      </h2>
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="text-zinc-400 text-xl md:text-2xl font-sans tracking-tight leading-relaxed mx-auto max-w-2xl"
      >
        A future where technology and physical reality are indistinguishable—a seamless global ecosystem powered by Lucid intelligence.
      </motion.p>
      <div className="flex flex-col items-center gap-12 pt-8">
        <div className="w-px h-24 bg-gradient-to-b from-blue-500/50 to-transparent" />
        <button 
          onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
          className="group flex flex-col items-center gap-4 text-[10px] uppercase tracking-[0.6em] font-black text-blue-500/60 hover:text-blue-500 transition-colors"
        >
          Service Matrix
          <ArrowDown className="w-5 h-5 animate-bounce" />
        </button>
      </div>
    </div>
  </section>
);

const ServicesHub = () => {
  const categories = [
    { id: 'infra', label: 'Infrastructure', count: '04' },
    { id: 'biotech', label: 'Biotechnology', count: '02' },
    { id: 'quantum', label: 'Quantum Cryptography', count: '01' },
    { id: 'orbital', label: 'Orbital Logistics', count: '03' },
  ];

  return (
    <section id="services" className="relative min-h-[80vh] bg-[#050505] border-y border-white/5 flex flex-col justify-center px-8 md:px-24 py-24">
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="space-y-4">
            <span className="text-[9px] uppercase tracking-[0.5em] text-zinc-600 font-bold opacity-70">// OPERATIONS_HUB</span>
            <h2 className="font-display text-5xl md:text-8xl uppercase tracking-tighter text-glass leading-none">
              Strategic Matrix
            </h2>
          </div>
          <p className="max-w-xs text-xs text-zinc-500 uppercase tracking-widest leading-loose">
            Deploying high-velocity solutions across the industrial spectrum. 
            Selected competency verticals displayed below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => document.getElementById(cat.id)?.scrollIntoView({ behavior: 'smooth' })}
              className="group bg-black p-12 text-left hover:bg-zinc-900 transition-colors relative overflow-hidden"
            >
              <span className="block text-[10px] font-mono text-zinc-700 mb-8 group-hover:text-emerald-400 transition-colors">[{cat.count}]</span>
              <h3 className="font-display text-2xl uppercase tracking-tighter text-white mb-4 group-hover:translate-x-2 transition-transform duration-500">
                {cat.label}
              </h3>
              <div className="w-8 h-px bg-white/20 group-hover:w-full transition-all duration-700" />
              <ArrowDown className="-rotate-45 w-4 h-4 absolute top-12 right-12 opacity-0 group-hover:opacity-40 transition-opacity" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

const ThreeBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // Subtle Grid/Particles
    const geometry = new THREE.BufferGeometry();
    const count = 3000;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 10;
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
      size: 0.012,
      color: 0x666666,
      transparent: true,
      opacity: 0.3,
    });
    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Abstract Geometric Shape
    const geoSize = window.innerWidth < 768 ? 0.3 : 0.4;
    const abstractGeo = new THREE.IcosahedronGeometry(geoSize, 1);
    const abstractMat = new THREE.MeshBasicMaterial({
      color: 0x666666,
      wireframe: true,
      transparent: true,
      opacity: 0.1,
    });
    const mesh = new THREE.Mesh(abstractGeo, abstractMat);
    scene.add(mesh);

    // Floating secondary shapes (The Cluster)
    const cluster = new THREE.Group();
    for (let i = 0; i < 5; i++) {
      const sSize = Math.random() * 0.1;
      const sGeo = new THREE.OctahedronGeometry(sSize, 0);
      const sMat = new THREE.MeshBasicMaterial({ color: 0x444444, wireframe: true, transparent: true, opacity: 0.1 });
      const sMesh = new THREE.Mesh(sGeo, sMat);
      sMesh.position.set(
        (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 2,
        (Math.random() - 0.5) * 2
      );
      cluster.add(sMesh);
    }
    scene.add(cluster);

    camera.position.z = 2.5;

    const handleMouseMove = (event: MouseEvent) => {
      mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      requestAnimationFrame(animate);

      // Smooth follow with slight lag for organic feel
      mesh.position.x += (mouse.current.x * 0.8 - mesh.position.x) * 0.02;
      mesh.position.y += (mouse.current.y * 0.8 - mesh.position.y) * 0.02;
      
      mesh.rotation.y += 0.002;
      mesh.rotation.x += 0.001;

      cluster.position.x += (mouse.current.x * 0.4 - cluster.position.x) * 0.01;
      cluster.position.y += (mouse.current.y * 0.4 - cluster.position.y) * 0.01;
      cluster.rotation.z += 0.001;
      cluster.children.forEach((child, i) => {
        child.rotation.x += 0.01 * (i + 1);
        child.rotation.y += 0.01 * (i + 1);
      });

      // Particles react dynamically to mouse position
      points.rotation.y += 0.0005 + (mouse.current.x * 0.002);
      points.rotation.x += 0.0002 + (mouse.current.y * 0.002);
      
      // Subtle pulse
      const time = Date.now() * 0.001;
      points.scale.setScalar(1 + Math.sin(time) * 0.05);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0 opacity-40" />;
};

const Section = ({ 
  id, 
  title, 
  subtitle, 
  bgImage, 
  bgVideo,
  index,
  align = 'left' 
}: { 
  id: string; 
  title: string; 
  subtitle: string; 
  bgImage: string;
  bgVideo?: string;
  index: number;
  align?: 'left' | 'right';
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Clip path reveal animation
      gsap.fromTo(contentRef.current, 
        { clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)' },
        { 
          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
          duration: 1.8,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top center',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Parallax effect on bg
      gsap.to(`.bg-${id}`, {
        y: '-10%',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      });

      // High-precision parallax for background
      gsap.to(`.bg-${id} .scale-110`, {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });

      // Staggered text reveal
      if (textRef.current) {
        gsap.from(textRef.current.children, {
          y: 150,
          opacity: 0,
          duration: 1.4,
          stagger: 0.15,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top center+=100',
          }
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id={id} className="relative group overflow-hidden">
      <div className={`absolute inset-0 z-0 bg-cover bg-center transition-transform duration-700 bg-${id}`}>
        <div className="absolute inset-0 scale-110">
          {bgVideo ? (
            <video 
              autoPlay 
              muted 
              loop 
              playsInline 
              className="w-full h-full object-cover"
              poster={bgImage}
            >
              <source src={bgVideo} type="video/mp4" />
            </video>
          ) : (
            <div 
              className="w-full h-full bg-cover bg-center" 
              style={{ backgroundImage: `url(${bgImage})` }} 
            />
          )}
        </div>
        <div className="absolute inset-0 bg-black/60 vignette" />
      </div>
      
      <div ref={contentRef} className="relative z-10 h-full w-full flex items-center px-8 md:px-24 py-32">
        <div className={`w-full max-w-7xl mx-auto flex flex-col ${align === 'right' ? 'items-end text-right' : 'items-start'}`}>
          <TextReveal className="mb-8">
            <div className="inline-block bg-zinc-950 px-4 py-2 border border-zinc-900/50 backdrop-blur-sm">
              <span className="text-[9px] uppercase tracking-[0.5em] font-black text-zinc-500">
                MOD_0{index} // {id.toUpperCase()}_UNIT
              </span>
            </div>
          </TextReveal>
          
          <div className="overflow-visible">
            <TextReveal>
              <span className="block font-sans text-xs md:text-sm tracking-[0.6em] uppercase mb-6 text-zinc-400 font-black opacity-80">
                {subtitle}
              </span>
            </TextReveal>
            <h2 className="font-display text-[clamp(4rem,14vw,10rem)] leading-[0.85] uppercase tracking-[-0.04em] text-white">
              {title.split(' // ').map((line, i) => (
                <TextReveal key={i} className={i === 1 ? 'text-glass mt-4' : ''}>
                  <span className="block">{line}</span>
                </TextReveal>
              ))}
            </h2>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 1 }}
            className="mt-20 flex items-center gap-10"
          >
            <button 
              onClick={() => {
                const nextId = SECTION_IDS[index]; 
                const target = document.getElementById(nextId);
                if (target) target.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group relative px-12 py-5 bg-white text-black font-black uppercase tracking-[0.4em] transition-all duration-500 text-[10px] text-nowrap rounded-none overflow-hidden"
            >
              <span className="relative z-10">Access Unit</span>
              <div className="absolute inset-0 bg-emerald-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            </button>
            <div className="h-px w-40 bg-zinc-900 hidden lg:block relative overflow-hidden">
              <motion.div 
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 1.5 }}
                className="absolute inset-0 bg-white/20 origin-left"
              />
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative structural accents */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-zinc-800/30"></div>
      <div className="absolute right-0 top-0 bottom-0 w-px bg-zinc-800/30"></div>
    </section>
  );
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    { role: 'assistant', content: 'Hello, I am Luckycia. How can I assist you today with QWAMELUCID operations?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const model = "gemini-3-flash-preview"; 
      const systemInstruction = `
        You are Luckycia, the official AI assistant for QWAMELUCID SYSTEMS.
        Company: QWAMELUCID
        Mission: To provide unyielding digital and physical foundations for the world's most critical enterprises (Systemic Integrity).
        Vision: A future where tech/reality are indistinguishable via a seamless global ecosystem (The Synthetic Horizon).
        Sectors: Industrial Holding, Infrastructure, Biotechnology, Quantum Defense, Orbital Logistics.
        Contact Details: 
        - Phone: 0257783281
        - Email: amoahclement223@gmail.com
        Socials:
        - TikTok: @qwamelucid
        - Snapchat: qwame_lucid
        Tone: Professional, helpful, sleek, and high-end. 
        Identity: You are Luckycia. Always be polite and factual about QWAMELUCID. You help users navigate the site and understand the company's holdings and philosophy.
      `;

      // Simple history implementation
      const history = messages.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }]
      }));

      const response = await ai.models.generateContent({
        model,
        contents: [
          ...history,
          { role: 'user', parts: [{ text: userMessage }] }
        ],
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });

      const reply = response.text || "I'm sorry, I encountered an issue. Please try again.";
      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: "System connection interrupted. Please check your network." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-[100] w-16 h-16 bg-white text-black rounded-full flex items-center justify-center shadow-[0_10px_40px_rgba(255,255,255,0.2)] hover:scale-110 active:scale-95 transition-all duration-300 group"
      >
        <MessageSquare className="w-6 h-6" />
        <span className="absolute -top-12 right-0 bg-white text-black text-[10px] py-1.5 px-4 font-bold uppercase tracking-widest hidden group-hover:block whitespace-nowrap rounded-sm">
          Chat with Luckycia
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            className="fixed bottom-24 right-4 md:right-8 h-[min(600px,calc(100vh-120px))] w-[calc(100%-2rem)] md:w-[400px] bg-zinc-950 border border-white/10 z-[1001] flex flex-col shadow-2xl rounded-2xl overflow-hidden"
          >
            {/* Elegant Header */}
            <div className="bg-zinc-900 px-6 py-5 flex items-center justify-between border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <span className="text-black font-display font-bold text-xs">L</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-white tracking-widest uppercase">Luckycia AI</span>
                  <span className="text-[9px] text-emerald-400 font-bold tracking-widest uppercase flex items-center gap-1.5">
                    <div className="w-1 h-1 bg-emerald-400 rounded-full animate-pulse"></div> Active
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
                aria-label="Close chat"
              >
                <X className="w-4 h-4 text-zinc-400" />
              </button>
            </div>

      {/* Message History */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-black/40">
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.5, ease: 'backOut' }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[85%] px-5 py-3.5 rounded-2xl text-[13px] leading-relaxed shadow-xl ${
                msg.role === 'user' 
                  ? 'bg-white text-black rounded-br-none font-medium' 
                  : 'bg-zinc-900 text-zinc-200 rounded-bl-none border border-white/5'
              }`}>
                {msg.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className="bg-zinc-900 border border-white/5 px-5 py-3 rounded-2xl rounded-bl-none flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

            {/* Input Wrapper */}
            <div className="p-5 border-t border-white/5 bg-zinc-900/50">
              <div className="flex items-center gap-3 bg-black border border-white/10 px-4 py-1.5 rounded-xl focus-within:border-white/30 transition-colors">
                <input 
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask Luckycia..."
                  className="flex-1 bg-transparent border-none focus:outline-none focus:ring-0 text-white text-[13px] py-3"
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="p-2 text-white disabled:opacity-20 transition-all hover:scale-110 active:scale-90"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-4 flex justify-center">
                <span className="text-[8px] text-zinc-600 uppercase tracking-[0.3em] font-bold">
                  Powered by QWAMELUCID Intelligence
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5),
        y: (e.clientY / window.innerHeight - 0.5)
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    // Reveal top bar on load
    gsap.from('.nav-rail', {
      x: -50,
      opacity: 0,
      duration: 1,
      ease: 'power4.out',
      delay: 0.5
    });

    gsap.from('.header-logo', {
      y: -20,
      opacity: 0,
      duration: 1,
      ease: 'power4.out',
      delay: 0.8
    });
  }, []);

  return (
    <div ref={containerRef} className="relative w-full bg-[#050505]">
      <ThreeBackground />

      {/* Dynamic Scroll Progress Indicator */}
      <ScrollProgress />

      {/* Massive Typography Layer */}
      <div className="fixed inset-0 flex flex-col justify-center items-center z-0 opacity-[0.012] pointer-events-none select-none overflow-hidden mix-blend-screen">
        <motion.h1 
          animate={{ x: mouse.x * 20, y: mouse.y * 20 }}
          transition={{ type: 'spring', damping: 50, stiffness: 100 }}
          className="text-[min(30vw,450px)] font-display font-black leading-none tracking-[-0.08em] text-white whitespace-nowrap"
        >
          LUCID
        </motion.h1>
        <motion.h1 
          animate={{ x: -mouse.x * 30, y: -mouse.y * 30 }}
          transition={{ type: 'spring', damping: 50, stiffness: 100 }}
          className="text-[min(30vw,450px)] font-display font-black leading-none tracking-[-0.08em] text-white whitespace-nowrap"
        >
          SYSTEMS
        </motion.h1>
      </div>
      
      {/* Structural Borders */}
      <div className="fixed left-0 top-0 bottom-0 w-px bg-zinc-800/30 z-[60]"></div>
      <div className="fixed right-0 top-0 bottom-0 w-px bg-zinc-800/30 z-[60]"></div>
      
      {/* Navigation Overlay */}
      <nav className="fixed top-0 left-0 w-full z-[70] p-6 md:p-12 flex justify-between items-start mix-blend-difference pointer-events-none">
        <div className="header-logo pointer-events-auto flex flex-col">
          <span className="text-[8px] uppercase tracking-[1em] text-zinc-500 font-bold mb-3 opacity-60">SYSTEM_ESTD // 2024</span>
          <div className="text-3xl font-display font-black tracking-[-0.05em] text-white flex items-center gap-1 group cursor-pointer">
            <div className="w-1 h-12 bg-emerald-500 mr-4 group-hover:w-3 group-hover:bg-white transition-all duration-700 ease-expo"></div>
            <span className="group-hover:translate-x-1 transition-transform duration-500">LUCID_</span>
            <span className="opacity-40 italic group-hover:opacity-100 group-hover:text-emerald-500 transition-all duration-500">SYSTEMS</span>
          </div>
        </div>
        <div className="flex gap-12 md:gap-24 items-center pointer-events-auto mt-6">
          <div className="hidden lg:flex gap-14 text-[9px] uppercase tracking-[0.5em] font-black text-zinc-400">
            <button 
              onClick={() => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })}
              className="cursor-pointer hover:text-white transition-all duration-300 relative group"
            >
              <span>Home</span>
              <div className="absolute -bottom-2 left-0 w-full h-px bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </button>
            <button 
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              className="cursor-pointer hover:text-white transition-all duration-300 relative group"
            >
              <span>The_Story</span>
              <div className="absolute -bottom-2 left-0 w-full h-px bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </button>
            <button 
              onClick={() => document.getElementById('mission')?.scrollIntoView({ behavior: 'smooth' })}
              className="cursor-pointer hover:text-white transition-all duration-300 relative group"
            >
              <span>Mission</span>
              <div className="absolute -bottom-2 left-0 w-full h-px bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </button>
            <button 
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="cursor-pointer hover:text-white transition-all duration-300 relative group"
            >
              <span>Competencies</span>
              <div className="absolute -bottom-2 left-0 w-full h-px bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </button>
          </div>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="cursor-pointer hover:text-white transition-all duration-300 relative group"
            >
              <span>Contact</span>
              <div className="absolute -bottom-2 left-0 w-full h-px bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </button>
          </div>
          <button 
            aria-label="Toggle menu"
            onClick={() => setIsMenuOpen(true)}
            className="w-14 h-14 flex flex-col justify-center items-center gap-2 bg-zinc-950 border border-white/5 rounded-full group hover:bg-white transition-all duration-500 hover:scale-110 shadow-2xl"
          >
            <div className="w-6 h-px bg-white group-hover:bg-black transition-colors rotate-0 group-hover:rotate-45 translate-y-0.5"></div>
            <div className="w-6 h-px bg-white group-hover:bg-black transition-colors rotate-0 group-hover:-rotate-45 -translate-y-0.5"></div>
          </button>
      </nav>

      {/* Side Rail Info */}
      <div className="nav-rail fixed left-6 md:left-12 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-12 font-mono text-[10px] tracking-[0.5em] uppercase mix-blend-difference">
        <span className="rotate-90 origin-left whitespace-nowrap mb-8 opacity-40">Industrial Evolution</span>
        <span className="rotate-90 origin-left whitespace-nowrap mb-8 opacity-40">Future Proofing</span>
        <span className="rotate-90 origin-left whitespace-nowrap opacity-40">Bio-Integrity</span>
      </div>

      {/* Sections */}
      <main>
        <Section 
          id="hero" 
          title="Qwame Lucid // Systems" 
          subtitle="Strategic Industrial Integration" 
          bgImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
          bgVideo="https://videos.pexels.com/video-files/3125396/3125396-uhd_2560_1440_25fps.mp4"
          index={1}
        />
        
        <AboutSection />
        
        <MissionSection />
        
        <VisionSection />
        
        <ServicesHub />
        
        <Section 
          id="infra" 
          title="Structural Growth" 
          subtitle="Infrastructure Solutions" 
          bgImage="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070&auto=format&fit=crop"
          bgVideo="https://videos.pexels.com/video-files/3196231/3196231-uhd_2560_1440_25fps.mp4"
          align="right"
          index={6}
        />
        
        <Section 
          id="biotech" 
          title="Bio Intelligence" 
          subtitle="Modern Biotechnology" 
          bgImage="https://images.unsplash.com/photo-1532187863486-abf9d39d998e?q=80&w=2070&auto=format&fit=crop"
          bgVideo="https://videos.pexels.com/video-files/4489399/4489399-uhd_2560_1440_25fps.mp4"
          index={7}
        />

        <Section 
          id="logistics" 
          title="Global Flow" 
          subtitle="Logistic Evolution" 
          bgImage="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop"
          bgVideo="https://videos.pexels.com/video-files/4489457/4489457-uhd_2560_1440_25fps.mp4"
          align="right"
          index={8}
        />

        <Section 
          id="engineering" 
          title="Precision Core" 
          subtitle="Mechanical Excellence" 
          bgImage="https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?q=80&w=2070&auto=format&fit=crop"
          bgVideo="https://videos.pexels.com/video-files/5854093/5854093-uhd_2560_1440_24fps.mp4"
          index={9}
        />

        <Section 
          id="energy" 
          title="Clean Power" 
          subtitle="Future Energy Systems" 
          bgImage="https://images.unsplash.com/photo-1466611653911-95282fc3656b?q=80&w=2074&auto=format&fit=crop"
          bgVideo="https://videos.pexels.com/video-files/4489345/4489345-uhd_2560_1440_25fps.mp4"
          align="right"
          index={10}
        />

        <Section 
          id="resource" 
          title="Resource Logic" 
          subtitle="Optimization Systems" 
          bgImage="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2070&auto=format&fit=crop"
          bgVideo="https://videos.pexels.com/video-files/3847625/3847625-hd_1920_1080_30fps.mp4"
          index={11}
        />

        <Section 
          id="autonomous" 
          title="Deep Automation" 
          subtitle="Autonomous Networks" 
          bgImage="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop"
          bgVideo="https://videos.pexels.com/video-files/5854128/5854128-uhd_2560_1440_24fps.mp4"
          align="right"
          index={12}
        />

        <Section 
          id="quantum" 
          title="Quantum Shield" 
          subtitle="Defense Cryptography" 
          bgImage="https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=2070&auto=format&fit=crop"
          bgVideo="https://videos.pexels.com/video-files/5199632/5199632-uhd_2560_1440_24fps.mp4"
          index={13}
        />

        <Section 
          id="orbital" 
          title="Orbital Systems" 
          subtitle="Aerospace Logistics" 
          bgImage="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
          bgVideo="https://videos.pexels.com/video-files/2096531/2096531-uhd_2560_1440_25fps.mp4"
          align="right"
          index={14}
        />

        <Section 
          id="venturer" 
          title="Growth Matrix" 
          subtitle="Venture Strategy" 
          bgImage="https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=2070&auto=format&fit=crop"
          bgVideo="https://videos.pexels.com/video-files/3125396/3125396-uhd_2560_1440_25fps.mp4"
          index={15}
        />

        <Section 
          id="oceanic" 
          title="Pressure Core" 
          subtitle="Oceanic Intelligence" 
          bgImage="https://images.unsplash.com/photo-1551244072-5d12893278ab?q=80&w=2129&auto=format&fit=crop"
          bgVideo="https://videos.pexels.com/video-files/4315410/4315410-uhd_2560_1440_25fps.mp4"
          align="right"
          index={16}
        />

        <Section 
          id="deepcore" 
          title="Magma Flow" 
          subtitle="DeepCore Mining" 
          bgImage="https://images.unsplash.com/photo-1518115392575-dc3498877bc8?q=80&w=1978&auto=format&fit=crop"
          bgVideo="https://videos.pexels.com/video-files/5199634/5199634-uhd_2560_1440_24fps.mp4"
          index={17}
        />

        <Section 
          id="synapse" 
          title="Neural Link" 
          subtitle="Synapse Interface" 
          bgImage="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2070&auto=format&fit=crop"
          bgVideo="https://videos.pexels.com/video-files/3129957/3129957-uhd_2560_1440_25fps.mp4"
          align="right"
          index={18}
        />

        <Section 
          id="celestial" 
          title="Void Anchor" 
          subtitle="Celestial Works" 
          bgImage="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2072&auto=format&fit=crop"
          bgVideo="https://videos.pexels.com/video-files/3134015/3134015-uhd_2560_1440_25fps.mp4"
          index={19}
        />

        <Section 
          id="chrono" 
          title="Frozen Time" 
          subtitle="Chrono Vaults" 
          bgImage="https://images.unsplash.com/photo-1501139083538-0139583c060f?q=80&w=2070&auto=format&fit=crop"
          bgVideo="https://videos.pexels.com/video-files/4763836/4763836-uhd_2560_1440_25fps.mp4"
          align="right"
          index={20}
        />

        <Section 
          id="stellar" 
          title="Supernova" 
          subtitle="Stellar Energy" 
          bgImage="https://images.unsplash.com/photo-1464802686167-b939a6910659?q=80&w=2033&auto=format&fit=crop"
          bgVideo="https://videos.pexels.com/video-files/3133139/3133139-uhd_2560_1440_25fps.mp4"
          index={21}
        />

        <Section 
          id="plasma" 
          title="Core Reaction" 
          subtitle="Plasma Shielding" 
          bgImage="https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?q=80&w=2070&auto=format&fit=crop"
          bgVideo="https://videos.pexels.com/video-files/5199628/5199628-uhd_2560_1440_24fps.mp4"
          align="right"
          index={22}
        />

        {/* Footer / Contact Section */}
        <section id="contact" className="relative flex flex-col justify-center items-center px-8 text-center bg-[#050505]">
          <div className="max-w-4xl mx-auto space-y-16">
            <h2 className="font-display text-[clamp(3.5rem,12vw,9rem)] uppercase tracking-tight text-glass">
              Connect_
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 text-left py-16 border-y border-white/5">
              <div className="space-y-12">
                <div className="group cursor-pointer">
                  <span className="block font-sans text-[9px] uppercase tracking-[0.6em] text-zinc-600 font-bold mb-4 opacity-70">// TELEMETRY</span>
                  <a href="tel:0257783281" className="text-xl md:text-3xl font-display uppercase tracking-[-0.04em] flex items-center gap-6 group-hover:pl-4 transition-all duration-500">
                    0257783281 <ArrowDown className="-rotate-45 w-6 h-6 opacity-20" />
                  </a>
                </div>
                <div className="group cursor-pointer">
                  <span className="block font-sans text-[9px] uppercase tracking-[0.6em] text-zinc-600 font-bold mb-4 opacity-70">// CORE_COMMS</span>
                  <a href="mailto:amoahclement223@gmail.com" className="text-xl md:text-3xl font-display tracking-[-0.04em] flex items-center gap-6 group-hover:pl-4 transition-all duration-500 text-glass">
                    amoahclement223@gmail.com <ArrowDown className="-rotate-45 w-6 h-6 opacity-20" />
                  </a>
                </div>
              </div>
              
              <div className="space-y-10">
                <span className="block font-sans text-[9px] uppercase tracking-[0.6em] text-zinc-600 font-bold mb-8 opacity-70">// NETWORK_NODES</span>
                <div className="flex flex-col gap-6">
                  <a href="https://tiktok.com/@qwamelucid" className="group flex items-center gap-6 hover:pl-4 transition-all duration-500">
                    <div className="w-12 h-12 bg-zinc-950 border border-zinc-900 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500 rounded-sm">
                      <Music className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-display font-bold text-xl uppercase tracking-tighter">TikTok</span>
                      <span className="text-[9px] font-mono opacity-30 uppercase tracking-[0.2em] translate-y-[-2px]">@qwamelucid</span>
                    </div>
                  </a>
                  <a href="#" className="group flex items-center gap-6 hover:pl-4 transition-all duration-500">
                    <div className="w-12 h-12 bg-zinc-950 border border-zinc-900 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500 rounded-sm">
                      <Ghost className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-display font-bold text-xl uppercase tracking-tighter">Snapchat</span>
                      <span className="text-[9px] font-mono opacity-30 uppercase tracking-[0.2em] translate-y-[-2px]">@qwame_lucid</span>
                    </div>
                  </a>
                </div>
                <div className="pt-12">
                  <p className="text-[10px] opacity-20 font-sans tracking-[0.3em] font-medium max-w-sm leading-relaxed uppercase">
                    ESTABLISHING THE NEW STANDARD IN INDUSTRIAL INFRASTRUCTURE AND GLOBAL BIOTECHNOLOGY HOLDINGS. WORLDWIDE OPERATIONS.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="absolute bottom-12 font-sans text-[8px] tracking-[0.6em] opacity-20 uppercase font-bold">
            © 2026 QWAMELUCID_HOLDINGS. ALL_SYSTEMS_OPERATIONAL.
          </div>
        </section>
      </main>

      <Chatbot />
      
      {/* Site Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed inset-0 z-[1000] bg-[#050505] flex flex-col p-12 md:p-24 overflow-y-auto"
          >
            <div className="flex justify-between items-start mb-24">
              <div className="text-xl font-display font-extrabold tracking-[-0.08em] text-white">LUCID_INDEX</div>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="w-14 h-14 flex flex-col justify-center items-center bg-white rounded-full group hover:bg-zinc-200 transition-all duration-300"
              >
                <X className="w-6 h-6 text-black" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-24">
              <div className="flex flex-col gap-6">
                <span className="text-[10px] uppercase tracking-[0.4em] text-zinc-600 font-bold opacity-70 mb-4">// ARCHIVE</span>
                {['hero', 'about', 'services'].map((id) => (
                  <button 
                    key={id}
                    onClick={() => {
                      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                      setIsMenuOpen(false);
                    }}
                    className="text-white font-display text-4xl uppercase tracking-tighter hover:pl-4 transition-all duration-500 text-left hover:text-emerald-400"
                  >
                    {id}
                  </button>
                ))}
                <div className="pt-12">
                  <span className="text-[10px] uppercase tracking-[0.4em] text-zinc-600 font-bold opacity-70 mb-6 block">// CORE_COMPETENCIES</span>
                  <div className="flex flex-col gap-4">
                    {SECTION_IDS.slice(3, 10).map((id) => (
                      <button 
                        key={id}
                        onClick={() => {
                          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                          setIsMenuOpen(false);
                        }}
                        className="text-zinc-500 font-display text-xl uppercase tracking-tighter hover:text-white transition-all text-left"
                      >
                        {id}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-4 md:mt-24">
                {SECTION_IDS.slice(10, 20).map((id) => (
                  <button 
                    key={id}
                    onClick={() => {
                      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                      setIsMenuOpen(false);
                    }}
                    className="text-zinc-500 font-display text-xl uppercase tracking-tighter hover:text-white transition-all text-left"
                  >
                    {id}
                  </button>
                ))}
              </div>
              <div className="flex flex-col gap-12 lg:mt-0">
                <div className="space-y-6">
                  <span className="block text-[10px] uppercase tracking-[0.4em] text-zinc-600 font-bold opacity-70 mb-4">// CORE_CONTACT</span>
                  <a href="tel:0257783281" className="block text-2xl font-display uppercase tracking-[-0.04em] text-white hover:text-emerald-400 transition-colors">0257783281</a>
                  <a href="mailto:amoahclement223@gmail.com" className="block text-xl font-display tracking-[-0.04em] text-white hover:text-emerald-400 transition-colors">amoahclement223@gmail.com</a>
                </div>
                <div className="space-y-6">
                  <span className="block text-[10px] uppercase tracking-[0.4em] text-zinc-600 font-bold opacity-70 mb-4">// SOCIALS</span>
                  <div className="flex gap-6">
                    <a href="https://tiktok.com/@qwamelucid" className="w-12 h-12 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all">
                      <Music className="w-5 h-5" />
                    </a>
                    <a href="#" className="w-12 h-12 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all">
                      <Ghost className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-24 pt-12 border-t border-white/5 text-[9px] uppercase tracking-[0.5em] text-zinc-700 font-bold flex flex-col md:flex-row justify-between gap-8">
              <span>© 2026 QWAMELUCID_HOLDINGS</span>
              <span>All Systems Operational // Secure Connection Active</span>
              <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="hover:text-white transition-colors"
              >
                Return to Surface
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255,255,255,0.05);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.2);
          border-radius: 2px;
        }
      `}} />
    </div>
  );
}

const ScrollProgress = () => {
  const [activeSection, setActiveSection] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = winScroll / height;
      setScrollProgress(scrolled);

      const threshold = window.innerHeight / 3;
      let current = 0;
      SECTION_IDS.forEach((id, index) => {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= threshold) {
            current = index;
          }
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Dynamic colors based on progress
  const getColor = (progress: number) => {
    if (progress < 0.2) return 'rgba(255, 255, 255, 0.8)';
    if (progress < 0.5) return 'rgba(110, 231, 183, 0.8)'; // emerald
    if (progress < 0.8) return 'rgba(147, 197, 253, 0.8)'; // blue
    return 'rgba(244, 114, 182, 0.8)'; // pink
  };

  const currentColor = getColor(scrollProgress);

  return (
    <div className="fixed right-6 md:right-10 top-1/2 -translate-y-1/2 z-[100] hidden md:flex flex-col items-center gap-10 group">
      {/* Progress Track */}
      <div className="relative h-48 w-[2px] bg-white/5 overflow-hidden rounded-full">
        <motion.div 
          className="absolute top-0 left-0 w-full shadow-[0_0_20px_white]"
          style={{ 
            height: `${scrollProgress * 100}%`,
            backgroundColor: currentColor
          }}
          transition={{ type: 'spring', damping: 30, stiffness: 100 }}
        />
      </div>
      
      {/* Magnetic Dots Display */}
      <div className="flex flex-col gap-3">
        {SECTION_IDS.map((id, index) => (
          <button
            key={id}
            onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}
            className="group/dot relative flex items-center justify-center p-1.5"
            aria-label={`Scroll to ${id}`}
          >
            <motion.div 
              animate={{
                scale: activeSection === index ? 1.8 : 1,
                opacity: activeSection === index ? 1 : 0.2,
                backgroundColor: activeSection === index ? currentColor : '#ffffff',
                boxShadow: activeSection === index ? `0 0 15px ${currentColor}` : 'none'
              }}
              className="w-1 h-1 rounded-full transition-all duration-500"
            />
            
            {/* Label Reveal */}
            <AnimatePresence>
              {activeSection === index && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="absolute right-8 pointer-events-none"
                >
                  <span className="text-[8px] uppercase tracking-[0.5em] font-black whitespace-nowrap text-glass" style={{ color: currentColor }}>
                    {id.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                  <div className="absolute top-1/2 -right-4 w-12 h-px bg-current opacity-20 -translate-y-1/2" />
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* Hover Tooltip */}
            {activeSection !== index && (
              <span className="absolute right-10 text-[7px] uppercase tracking-[0.4em] font-bold text-zinc-600 opacity-0 group-hover/dot:opacity-100 translate-x-4 group-hover/dot:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap bg-black border border-white/5 px-2 py-1">
                {id}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="absolute -bottom-20 flex flex-col items-center">
        <div className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center backdrop-blur-md">
          <span className="font-mono text-[9px] font-bold tracking-tighter" style={{ color: currentColor }}>
            {Math.round(scrollProgress * 100).toString().padStart(2, '0')}
          </span>
        </div>
      </div>
    </div>
  );
};
