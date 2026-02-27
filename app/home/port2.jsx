"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";

/* ═══════════════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════════════ */
const DATA = {
  name: "Abdul Qadir",
  role: "Software Developer",
  tagline: "Building responsive, scalable & user-friendly web experiences",
  email: "kadirfaziyaan567@gmail.com",
  phone: "+91 84760 66091",
  location: "Delhi, India",
  github: "https://github.com/qadir077",
  linkedin: "https://www.linkedin.com/in/abdul-qadir-266185285",
  instagram: "https://instagram.com/qadirr_saifeee",
  currently: "Software Developer @ ZNSoftech Pvt Ltd., Delhi",
  learning: "Next.js · Node.js · Golang · PHP",
  about: `I&apos;m a passionate Software Developer based in Delhi, India, with a BCA in Computer Science from Teerthanker Mahaveer University. I specialize in building responsive, user-friendly web applications using the MERN stack.

Currently working at ZNSoftech Pvt Ltd., where I&apos;ve optimized front-end performance by 25% and improved user engagement by 15% through UI/UX collaboration. I believe in clean code, seamless experiences, and never stopping learning.`,
  skills: [
    { name: "React.js", level: 92, color: "#61dafb" },
    { name: "JavaScript", level: 90, color: "#f7df1e" },
    { name: "Node.js", level: 85, color: "#68a063" },
    { name: "HTML / CSS", level: 95, color: "#e34c26" },
    { name: "MongoDB", level: 80, color: "#4db33d" },
    { name: "Next.js", level: 75, color: "#ffffff" },
    { name: "TypeScript", level: 72, color: "#3178c6" },
    { name: "Tailwind CSS", level: 88, color: "#38bdf8" },
    { name: "Python", level: 70, color: "#ffd343" },
    { name: "MySQL", level: 74, color: "#00758f" },
    { name: "PHP", level: 60, color: "#8892be" },
    { name: "Git / GitHub", level: 85, color: "#f34f29" },
  ],
  experience: [
    {
      role: "Software Developer",
      company: "ZNSoftech Pvt Ltd.",
      location: "Delhi, India",
      period: "July 2025 – Present",
      color: "#00f5c4",
      points: [
        "Built & deployed responsive web apps using HTML, CSS, JS, React.js, Node.js & MongoDB",
        "Optimized front-end performance reducing page load time by 25% via code splitting & lazy loading",
        "Collaborated with UI/UX team, increasing user engagement by 15%",
        "Integrated RESTful APIs & implemented authentication with JWT & OAuth2",
        "Automated CI/CD workflows with GitHub Actions, reducing deployment errors",
      ],
    },
    {
      role: "Python Development Intern",
      company: "Cetpa Infotech Pvt Ltd.",
      location: "Noida, India",
      period: "Jun 2023 – Aug 2023",
      color: "#a78bfa",
      points: [
        "Built a log file analyzer tool in Python to quickly identify errors",
        "Gained practical exposure to Git, Python best practices & agile workflows",
      ],
    },
  ],
  projects: [
    {
      title: "Personal Portfolio",
      tech: ["HTML", "CSS", "JavaScript"],
      desc: "Responsive personal portfolio showcasing education, skills & projects. Features resume download & smooth navigation.",
      github: "https://github.com/qadir077/persnol-portfolio",
      color: "#00f5c4",
      icon: "🖥",
    },
    {
      title: "Food Order Website",
      tech: ["React.js", "Node.js", "MongoDB", "Express"],
      desc: "Full-stack MERN food ordering platform with category browsing, cart management, search functionality & checkout flow.",
      github: "https://github.com/qadir077",
      color: "#f97316",
      icon: "🍔",
    },
    {
      title: "Netflix Clone",
      tech: ["JavaScript", "HTML", "CSS"],
      desc: "Netflix UI clone built to deepen front-end skills, featuring a responsive layout and dynamic content rendering.",
      github: "https://github.com/qadir077/Netflix-clone",
      color: "#ef4444",
      icon: "🎬",
    },
    {
      title: "Sabin Plastic",
      tech: ["HTML", "SCSS", "CSS"],
      desc: "Professional signage & plastics company website built with modern SCSS architecture and clean responsive layout.",
      github: "https://github.com/qadir077/sabin-plastic",
      color: "#a78bfa",
      icon: "🏭",
    },
  ],
  education: [
    { degree: "Bachelor of Computer Application (BCA)", school: "Teerthanker Mahaveer University", year: "2021 – 2024" },
    { degree: "Senior Secondary XII — Mathematics", school: "YMS Sen Sec Public School", year: "2019 – 2020" },
    { degree: "Secondary X — Computer", school: "YMS Sen Sec Public School", year: "2017 – 2018" },
  ],
};

/* ═══════════════════════════════════════════════════════
   THREE.JS 3D SCENE
═══════════════════════════════════════════════════════ */
function HeroScene() {
  const mountRef = useRef(null);
  useEffect(() => {
    let THREE, renderer, raf;
    const init = async () => {
      THREE = await import("three");
      const mount = mountRef.current;
      if (!mount) return;
      const W = mount.clientWidth, H = mount.clientHeight;
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(W, H);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, W / H, 0.1, 100);
      camera.position.set(0, 0, 6);

      // Core icosahedron
      const coreGeo = new THREE.IcosahedronGeometry(1.5, 1);
      const coreMat = new THREE.MeshStandardMaterial({ color: 0x020b14, emissive: 0x001a2e, metalness: 1, roughness: 0.15 });
      const core = new THREE.Mesh(coreGeo, coreMat);
      scene.add(core);

      // Wireframe shell
      const wireMat = new THREE.MeshBasicMaterial({ color: 0x00f5c4, wireframe: true, transparent: true, opacity: 0.4 });
      const wire = new THREE.Mesh(coreGeo.clone(), wireMat);
      wire.scale.setScalar(1.02);
      scene.add(wire);

      // Outer glow sphere
      const glowGeo = new THREE.SphereGeometry(1.8, 32, 32);
      const glowMat = new THREE.MeshBasicMaterial({ color: 0x00f5c4, transparent: true, opacity: 0.04, side: THREE.BackSide });
      scene.add(new THREE.Mesh(glowGeo, glowMat));

      // Orbiting rings
      const mkRing = (r, tube, color, rx, ry, rz) => {
        const m = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 8, 120), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.6 }));
        m.rotation.set(rx, ry, rz); scene.add(m); return m;
      };
      const rings = [
        mkRing(2.3, 0.012, 0x00f5c4, Math.PI / 2.5, 0.2, 0),
        mkRing(2.7, 0.008, 0xf97316, -Math.PI / 3, 0.4, 0.1),
        mkRing(3.1, 0.006, 0xa78bfa, Math.PI / 5, -0.3, Math.PI / 4),
      ];

      // Particle field
      const pCount = 500;
      const pPos = new Float32Array(pCount * 3);
      const pColors = new Float32Array(pCount * 3);
      const palette = [[0, 0.96, 0.77], [0.976, 0.588, 0.094], [0.655, 0.545, 0.980]];
      for (let i = 0; i < pCount; i++) {
        const r = 4 + Math.random() * 5;
        const t = Math.random() * Math.PI * 2, p = Math.acos(2 * Math.random() - 1);
        pPos[i * 3] = r * Math.sin(p) * Math.cos(t);
        pPos[i * 3 + 1] = r * Math.sin(p) * Math.sin(t);
        pPos[i * 3 + 2] = r * Math.cos(p);
        const c = palette[i % 3];
        pColors[i * 3] = c[0]; pColors[i * 3 + 1] = c[1]; pColors[i * 3 + 2] = c[2];
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
      pGeo.setAttribute("color", new THREE.BufferAttribute(pColors, 3));
      const pts = new THREE.Points(pGeo, new THREE.PointsMaterial({ size: 0.035, vertexColors: true, transparent: true, opacity: 0.8 }));
      scene.add(pts);

      // Lights
      scene.add(Object.assign(new THREE.AmbientLight(0x0a1628, 3)));
      const l1 = new THREE.PointLight(0x00f5c4, 4, 12); l1.position.set(4, 3, 3); scene.add(l1);
      const l2 = new THREE.PointLight(0xf97316, 3, 12); l2.position.set(-4, -2, 2); scene.add(l2);
      const l3 = new THREE.PointLight(0xa78bfa, 2, 8); l3.position.set(0, -4, 1); scene.add(l3);

      let mx = 0, my = 0;
      const onMM = (e) => { mx = (e.clientX / window.innerWidth - 0.5) * 2; my = (e.clientY / window.innerHeight - 0.5) * 2; };
      window.addEventListener("mousemove", onMM);

      let t = 0;
      const animate = () => {
        raf = requestAnimationFrame(animate);
        t += 0.005;
        core.rotation.x += (my * 0.4 - core.rotation.x) * 0.04;
        core.rotation.y += (mx * 0.4 - core.rotation.y) * 0.04;
        wire.rotation.copy(core.rotation);
        rings[0].rotation.z += 0.005;
        rings[1].rotation.z -= 0.004;
        rings[2].rotation.y += 0.003;
        pts.rotation.y += 0.0008;
        pts.rotation.x += 0.0003;
        l1.position.x = Math.sin(t) * 4; l1.position.z = Math.cos(t) * 4;
        l2.position.x = Math.cos(t * 0.7) * 4; l2.position.z = Math.sin(t * 0.7) * 4;
        renderer.render(scene, camera);
      };
      animate();

      const onResize = () => {
        const W2 = mount.clientWidth, H2 = mount.clientHeight;
        camera.aspect = W2 / H2; camera.updateProjectionMatrix();
        renderer.setSize(W2, H2);
      };
      window.addEventListener("resize", onResize);
      return () => { window.removeEventListener("mousemove", onMM); window.removeEventListener("resize", onResize); };
    };
    const cleanup = init();
    return () => {
      cancelAnimationFrame(raf);
      const mount = mountRef.current;
      if (renderer && mount) {
        try { mount.removeChild(renderer.domElement); } catch {}
        renderer.dispose();
      }
      cleanup.then?.(fn => fn?.());
    };
  }, []);
  return <div ref={mountRef} style={{ width: "100%", height: "100%" }} />;
}

/* ─── Floating cube for skills section ─── */
function SkillsCube() {
  const mountRef = useRef(null);
  useEffect(() => {
    let THREE, renderer, raf;
    const init = async () => {
      THREE = await import("three");
      const mount = mountRef.current;
      if (!mount) return;
      const W = mount.clientWidth, H = mount.clientHeight;
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(W, H);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      mount.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(50, W / H, 0.1, 100);
      camera.position.set(0, 0, 4);

      // Cube group
      const group = new THREE.Group();
      const boxGeo = new THREE.BoxGeometry(1.5, 1.5, 1.5);
      group.add(new THREE.Mesh(boxGeo, new THREE.MeshStandardMaterial({ color: 0x020b14, emissive: 0x001a1a, metalness: 0.95, roughness: 0.05 })));
      group.add(Object.assign(new THREE.Mesh(boxGeo, new THREE.MeshBasicMaterial({ color: 0x00f5c4, wireframe: true, transparent: true, opacity: 0.5 })), { scale: { x: 1.02, y: 1.02, z: 1.02 } }));

      // Orbiting small spheres
      [0, 1, 2].forEach((i) => {
        const s = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 16), new THREE.MeshBasicMaterial({ color: [0x00f5c4, 0xf97316, 0xa78bfa][i] }));
        s.userData.angle = (i / 3) * Math.PI * 2;
        s.userData.radius = 1.4 + i * 0.3;
        group.add(s);
      });
      scene.add(group);

      scene.add(Object.assign(new THREE.AmbientLight(0x0a1628, 2)));
      const l = new THREE.PointLight(0x00f5c4, 4, 10); l.position.set(3, 3, 3); scene.add(l);
      const l2 = new THREE.PointLight(0xf97316, 3, 10); l2.position.set(-3, -2, 2); scene.add(l2);

      let t = 0;
      const animate = () => {
        raf = requestAnimationFrame(animate);
        t += 0.01;
        group.rotation.x += 0.005; group.rotation.y += 0.007;
        group.children.slice(2).forEach((s, i) => {
          s.userData.angle += 0.02;
          s.position.x = Math.cos(s.userData.angle) * s.userData.radius;
          s.position.y = Math.sin(s.userData.angle * 0.7) * 0.8;
          s.position.z = Math.sin(s.userData.angle) * s.userData.radius;
        });
        renderer.render(scene, camera);
      };
      animate();
    };
    init();
    return () => {
      cancelAnimationFrame(raf);
      const mount = mountRef.current;
      if (renderer && mount) {
        try { mount.removeChild(renderer.domElement); } catch {}
        renderer.dispose();
      }
    };
  }, []);
  return <div ref={mountRef} style={{ width: "100%", height: "100%" }} />;
}

/* ═══════════════════════════════════════════════════════
   CUSTOM CURSOR
═══════════════════════════════════════════════════════ */
function Cursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const pos = useRef({ x: -100, y: -100 });
  const curr = useRef({ x: -100, y: -100 });
  useEffect(() => {
    const move = (e) => { pos.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener("mousemove", move);
    let raf;
    const loop = () => {
      curr.current.x += (pos.current.x - curr.current.x) * 0.1;
      curr.current.y += (pos.current.y - curr.current.y) * 0.1;
      if (ringRef.current) ringRef.current.style.transform = `translate(${curr.current.x - 18}px, ${curr.current.y - 18}px)`;
      if (dotRef.current) dotRef.current.style.transform = `translate(${pos.current.x - 3}px, ${pos.current.y - 3}px)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <>
      <div ref={ringRef} style={{ position: "fixed", top: 0, left: 0, width: 36, height: 36, border: "1.5px solid #00f5c4", borderRadius: "50%", pointerEvents: "none", zIndex: 9999, mixBlendMode: "exclusion" }} />
      <div ref={dotRef} style={{ position: "fixed", top: 0, left: 0, width: 6, height: 6, background: "#00f5c4", borderRadius: "50%", pointerEvents: "none", zIndex: 9999 }} />
    </>
  );
}

/* ═══════════════════════════════════════════════════════
   SECTION WRAPPER
═══════════════════════════════════════════════════════ */
const Section = ({ id, children, className = "" }) => {
  const ref = useRef(null);
  return (
    <section id={id} ref={ref} className={className} style={{ position: "relative" }}>
      {children}
    </section>
  );
};

const FadeIn = ({ children, delay = 0, direction = "up", className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: direction === "up" ? 40 : direction === "down" ? -40 : 0, x: direction === "left" ? 40 : direction === "right" ? -40 : 0 }}
    whileInView={{ opacity: 1, y: 0, x: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
  >{children}</motion.div>
);

const SectionTitle = ({ label, title, accent }) => (
  <FadeIn>
    <div style={{ marginBottom: "3rem" }}>
      <span style={{ fontFamily: "monospace", fontSize: 11, letterSpacing: 5, color: "#00f5c4", textTransform: "uppercase", display: "block", marginBottom: 12 }}>// {label}</span>
      <h2 style={{ fontSize: "clamp(2rem,4vw,3rem)", fontFamily: "'Syne',sans-serif", fontWeight: 800, color: "#e2e8f0", lineHeight: 1.1 }}>
        {title} <span style={{ color: "#00f5c4" }}>{accent}</span>
      </h2>
      <div style={{ width: 60, height: 3, background: "linear-gradient(90deg,#00f5c4,transparent)", marginTop: 16, borderRadius: 2 }} />
    </div>
  </FadeIn>
);

/* ═══════════════════════════════════════════════════════
   MAIN PORTFOLIO
═══════════════════════════════════════════════════════ */
export default function Page() {
  const [active, setActive] = useState("Home");
  const [typedText, setTypedText] = useState("");
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  // Typewriter effect
  const roles = ["Software Developer", "MERN Stack Developer", "React.js Enthusiast", "UI/UX Implementor"];
  const roleIdx = useRef(0);
  const charIdx = useRef(0);
  const deleting = useRef(false);
  useEffect(() => {
    const interval = setInterval(() => {
      const role = roles[roleIdx.current];
      if (!deleting.current) {
        setTypedText(role.slice(0, charIdx.current + 1));
        charIdx.current++;
        if (charIdx.current === role.length) { deleting.current = true; clearInterval(interval); setTimeout(() => { const i2 = setInterval(() => { setTypedText(role.slice(0, charIdx.current - 1)); charIdx.current--; if (charIdx.current === 0) { deleting.current = false; roleIdx.current = (roleIdx.current + 1) % roles.length; clearInterval(i2); } }, 40); }, 1600); }
      }
    }, 80);
    return () => clearInterval(interval);
  }, [roles]);

  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setActive(id);
  };

  const handleContact = (e) => {
    e.preventDefault();
    setSent(true);
    setContactForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  const NAV = ["Home", "About", "Experience", "Projects", "Skills", "Contact"];

  return (
    <div style={{ background: "#020b14", minHeight: "100vh", color: "#e2e8f0", overflowX: "hidden", cursor: "none" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { cursor: none !important; }
        a, button { cursor: none !important; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #020b14; }
        ::-webkit-scrollbar-thumb { background: #00f5c4; border-radius: 4px; }
        .skill-bar { transition: width 1.5s cubic-bezier(0.16,1,0.3,1); }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-16px)} }
        @keyframes pulse-ring { 0%{transform:scale(1);opacity:0.6} 100%{transform:scale(1.8);opacity:0} }
        @keyframes scanline { 0%{transform:translateY(-100%)} 100%{transform:translateY(100vh)} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        .float { animation: float 4s ease-in-out infinite; }
        .blink { animation: blink 1s step-end infinite; }
      `}</style>

      <Cursor />

      {/* Scroll progress bar */}
      <motion.div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg,#00f5c4,#f97316)", scaleX, transformOrigin: "0%", zIndex: 1000 }} />

      {/* Scanline overlay */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 5, overflow: "hidden", opacity: 0.025 }}>
        <div style={{ position: "absolute", width: "100%", height: 2, background: "rgba(0,245,196,0.5)", animation: "scanline 8s linear infinite" }} />
      </div>

      {/* Grid background */}
      <div style={{ position: "fixed", inset: 0, backgroundImage: "linear-gradient(rgba(0,245,196,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(0,245,196,0.025) 1px,transparent 1px)", backgroundSize: "60px 60px", pointerEvents: "none", zIndex: 0 }} />

      {/* NAV */}
      <motion.nav initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: "0 5%", height: 70, display: "flex", alignItems: "center", justifyContent: "space-between", backdropFilter: "blur(20px)", background: "rgba(2,11,20,0.85)", borderBottom: "1px solid rgba(0,245,196,0.1)" }}>
        <div onClick={() => scrollTo("Home")} style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 22, color: "#00f5c4", letterSpacing: -1, cursor: "none" }}>
          AQ<span style={{ color: "#f97316" }}>.</span>
        </div>
        <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
          {NAV.map((item) => (
            <button key={item} onClick={() => scrollTo(item.toLowerCase())}
              style={{ background: "none", border: "none", color: active === item ? "#00f5c4" : "rgba(226,232,240,0.5)", fontFamily: "'JetBrains Mono',monospace", fontSize: 12, letterSpacing: 1, padding: "4px 0", position: "relative", transition: "color 0.3s" }}>
              {active === item && <motion.span layoutId="nav-indicator" style={{ position: "absolute", bottom: -2, left: 0, right: 0, height: 1.5, background: "#00f5c4", borderRadius: 1 }} />}
              {item}
            </button>
          ))}
          <a href={DATA.github} target="_blank" rel="noreferrer"
            style={{ padding: "7px 18px", border: "1px solid #00f5c4", borderRadius: 6, fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#00f5c4", textDecoration: "none", letterSpacing: 1, transition: "background 0.3s" }}>
            GitHub
          </a>
        </div>
      </motion.nav>

      {/* ═══ HERO ═══ */}
      <Section id="home">
        <div style={{ minHeight: "100vh", display: "grid", gridTemplateColumns: "1fr 1fr", alignItems: "center", padding: "0 8%", paddingTop: 70, gap: 40, position: "relative", zIndex: 1 }}>
          {/* Left */}
          <motion.div initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}>
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: "#00f5c4", letterSpacing: 3, marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#00f5c4", boxShadow: "0 0 12px #00f5c4" }} />
              <div style={{ position: "relative", display: "inline-block" }}>
                <span>Available for opportunities</span>
                <span style={{ position: "absolute", inset: 0, animation: "pulse-ring 1.5s ease-out infinite", border: "1px solid #00f5c4", borderRadius: 2, pointerEvents: "none" }} />
              </div>
            </div>

            <h1 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, lineHeight: 1.05, marginBottom: 16 }}>
              <span style={{ display: "block", fontSize: "clamp(2.8rem,5vw,4.5rem)", color: "#e2e8f0" }}>Hi, I'm</span>
              <span style={{ display: "block", fontSize: "clamp(3rem,6vw,5.5rem)", background: "linear-gradient(135deg,#00f5c4 0%,#f97316 50%,#a78bfa 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Abdul Qadir
              </span>
            </h1>

            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "clamp(1rem,2vw,1.3rem)", color: "#94a3b8", marginBottom: 24, minHeight: 36 }}>
              <span style={{ color: "#00f5c4" }}>&gt; </span>
              {typedText}
              <span className="blink" style={{ color: "#00f5c4" }}>_</span>
            </div>

            <p style={{ fontSize: 15, color: "#64748b", lineHeight: 1.8, maxWidth: 480, marginBottom: 36, fontFamily: "'JetBrains Mono',monospace" }}>
              {DATA.tagline}
            </p>

            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <motion.button onClick={() => scrollTo("projects")} whileHover={{ scale: 1.04, boxShadow: "0 0 30px rgba(0,245,196,0.4)" }} whileTap={{ scale: 0.97 }}
                style={{ padding: "14px 32px", background: "linear-gradient(135deg,#00f5c4,#0891b2)", border: "none", borderRadius: 8, color: "#020b14", fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: 1 }}>
                View Projects
              </motion.button>
              <motion.button onClick={() => scrollTo("contact")} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                style={{ padding: "14px 32px", background: "transparent", border: "1.5px solid rgba(0,245,196,0.5)", borderRadius: 8, color: "#00f5c4", fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: 1 }}>
                Contact Me
              </motion.button>
            </div>

            <div style={{ display: "flex", gap: 20, marginTop: 40 }}>
              {[
                { label: "10+", sub: "Projects Built" },
                { label: "1+", sub: "Years Experience" },
                { label: "6+", sub: "Technologies" },
              ].map(({ label, sub }) => (
                <div key={sub}>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 28, color: "#00f5c4" }}>{label}</div>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: "#64748b", letterSpacing: 2, textTransform: "uppercase" }}>{sub}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right – 3D Scene */}
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{ height: "70vh", position: "relative" }}>
            <HeroScene />
            {/* Floating badges */}
            {[
              { text: "React.js", top: "12%", right: "5%", color: "#61dafb", delay: 0.8 },
              { text: "Node.js", top: "55%", right: "-2%", color: "#68a063", delay: 1.0 },
              { text: "MongoDB", bottom: "18%", left: "5%", color: "#4db33d", delay: 1.2 },
              { text: "Next.js", top: "25%", left: "2%", color: "#ffffff", delay: 1.4 },
            ].map(({ text, color, delay, ...pos }) => (
              <motion.div key={text} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay, type: "spring", stiffness: 200 }}
                style={{ position: "absolute", ...pos, padding: "7px 14px", background: "rgba(2,11,20,0.85)", border: `1px solid ${color}40`, borderRadius: 8, fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color, backdropFilter: "blur(10px)", boxShadow: `0 0 20px ${color}20`, animation: "float 4s ease-in-out infinite", animationDelay: `${delay}s` }}>
                {text}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}
          style={{ position: "absolute", bottom: 30, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, color: "#64748b", letterSpacing: 3 }}>SCROLL</div>
          <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, #00f5c4, transparent)" }} />
        </motion.div>
      </Section>

      {/* ═══ ABOUT ═══ */}
      <Section id="about" style={{ padding: "100px 8%", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <SectionTitle label="About Me" title="Who I" accent="Am" />
            <FadeIn delay={0.15}>
              <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 14, color: "#94a3b8", lineHeight: 2, marginBottom: 24, whiteSpace: "pre-line" }}>
                {DATA.about}
              </p>
            </FadeIn>
            <FadeIn delay={0.25}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 24 }}>
                {[
                  { label: "Location", val: DATA.location },
                  { label: "Email", val: "kadirfaziyaan567@..." },
                  { label: "Currently", val: "ZNSoftech Pvt Ltd." },
                  { label: "Learning", val: "Next.js · Golang" },
                  { label: "Languages", val: "English · Hindi · Urdu" },
                  { label: "Degree", val: "BCA – Computer Science" },
                ].map(({ label, val }) => (
                  <div key={label} style={{ padding: "12px 16px", background: "rgba(0,245,196,0.04)", border: "1px solid rgba(0,245,196,0.1)", borderRadius: 8 }}>
                    <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, color: "#00f5c4", letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>{label}</div>
                    <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: "#e2e8f0" }}>{val}</div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Avatar card */}
          <FadeIn delay={0.2} direction="left">
            <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
              <motion.div whileHover={{ rotateY: 8, rotateX: -4 }} transition={{ type: "spring", stiffness: 200 }}
                style={{ width: 320, height: 400, background: "linear-gradient(135deg,rgba(0,245,196,0.08),rgba(249,115,22,0.06))", border: "1px solid rgba(0,245,196,0.2)", borderRadius: 24, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20, backdropFilter: "blur(10px)", position: "relative", overflow: "hidden" }}>
                {/* Glow */}
                <div style={{ position: "absolute", width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle,rgba(0,245,196,0.12),transparent 70%)", top: "50%", left: "50%", transform: "translate(-50%,-50%)", pointerEvents: "none" }} />
                {/* Initials avatar */}
                <div style={{ width: 120, height: 120, borderRadius: "50%", background: "linear-gradient(135deg,#00f5c4,#0891b2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48, fontFamily: "'Syne',sans-serif", fontWeight: 800, color: "#020b14", boxShadow: "0 0 40px rgba(0,245,196,0.4)" }}>
                  AQ
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 24, color: "#e2e8f0" }}>{DATA.name}</div>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: "#00f5c4", marginTop: 6, letterSpacing: 1 }}>{DATA.role}</div>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#64748b", marginTop: 4 }}>{DATA.location}</div>
                </div>
                {/* Social links */}
                <div style={{ display: "flex", gap: 12 }}>
                  {[
                    { label: "GH", href: DATA.github, color: "#f97316" },
                    { label: "LI", href: DATA.linkedin, color: "#0077b5" },
                    { label: "IG", href: DATA.instagram, color: "#e1306c" },
                  ].map(({ label, href, color }) => (
                    <motion.a key={label} href={href} target="_blank" rel="noreferrer" whileHover={{ scale: 1.15, y: -3 }}
                      style={{ width: 36, height: 36, borderRadius: 8, border: `1px solid ${color}50`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 11, color, textDecoration: "none", background: `${color}10` }}>
                      {label}
                    </motion.a>
                  ))}
                </div>
                {/* Education badge */}
                <div style={{ padding: "8px 16px", background: "rgba(0,245,196,0.08)", border: "1px solid rgba(0,245,196,0.2)", borderRadius: 99, fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: "#00f5c4", letterSpacing: 1 }}>
                  🎓 BCA · TMU · 2024
                </div>
              </motion.div>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* ═══ EXPERIENCE ═══ */}
      <Section id="experience" style={{ padding: "100px 8%", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <SectionTitle label="Work History" title="My" accent="Experience" />
          <div style={{ position: "relative" }}>
            {/* Timeline line */}
            <div style={{ position: "absolute", left: 20, top: 0, bottom: 0, width: 1, background: "linear-gradient(to bottom,#00f5c4,rgba(0,245,196,0.1))" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
              {DATA.experience.map((exp, i) => (
                <FadeIn key={exp.company} delay={i * 0.15}>
                  <div style={{ paddingLeft: 60, position: "relative" }}>
                    {/* Dot */}
                    <motion.div whileInView={{ scale: [0, 1.4, 1] }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.15 }}
                      style={{ position: "absolute", left: 14, top: 4, width: 13, height: 13, borderRadius: "50%", background: exp.color, boxShadow: `0 0 16px ${exp.color}80`, border: "2px solid #020b14" }} />
                    <motion.div whileHover={{ x: 6 }} transition={{ type: "spring", stiffness: 300 }}
                      style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "28px 32px", borderLeft: `2px solid ${exp.color}` }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 10, marginBottom: 16 }}>
                        <div>
                          <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 20, color: "#e2e8f0" }}>{exp.role}</div>
                          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, color: exp.color, marginTop: 4 }}>{exp.company} · {exp.location}</div>
                        </div>
                        <div style={{ padding: "6px 14px", background: `${exp.color}15`, border: `1px solid ${exp.color}40`, borderRadius: 99, fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: exp.color }}>
                          {exp.period}
                        </div>
                      </div>
                      <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                        {exp.points.map((pt, j) => (
                          <li key={j} style={{ display: "flex", gap: 10, fontFamily: "'JetBrains Mono',monospace", fontSize: 13, color: "#94a3b8", lineHeight: 1.7 }}>
                            <span style={{ color: exp.color, flexShrink: 0, marginTop: 2 }}>▸</span>
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ═══ PROJECTS ═══ */}
      <Section id="projects" style={{ padding: "100px 8%", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <SectionTitle label="My Work" title="Featured" accent="Projects" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24 }}>
            {DATA.projects.map((proj, i) => (
              <FadeIn key={proj.title} delay={i * 0.1}>
                <motion.div whileHover={{ y: -10, boxShadow: `0 30px 60px ${proj.color}20` }} transition={{ type: "spring", stiffness: 200 }}
                  style={{ background: "rgba(255,255,255,0.02)", border: `1px solid rgba(255,255,255,0.07)`, borderRadius: 20, padding: "32px 28px", display: "flex", flexDirection: "column", gap: 16, height: "100%", position: "relative", overflow: "hidden" }}>
                  {/* Color accent bar */}
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,${proj.color},transparent)` }} />
                  {/* Glow */}
                  <div style={{ position: "absolute", top: -40, right: -40, width: 140, height: 140, borderRadius: "50%", background: `radial-gradient(circle,${proj.color}10,transparent 70%)`, pointerEvents: "none" }} />

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ fontSize: 36 }}>{proj.icon}</div>
                    <a href={proj.github} target="_blank" rel="noreferrer">
                      <motion.div whileHover={{ scale: 1.1, color: "#00f5c4" }}
                        style={{ padding: "6px 14px", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: "#64748b", display: "flex", alignItems: "center", gap: 6 }}>
                        ↗ Code
                      </motion.div>
                    </a>
                  </div>

                  <div>
                    <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 20, color: "#e2e8f0", marginBottom: 10 }}>{proj.title}</div>
                    <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5, color: "#64748b", lineHeight: 1.75 }}>{proj.desc}</p>
                  </div>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: "auto", paddingTop: 8 }}>
                    {proj.tech.map((t) => (
                      <span key={t} style={{ padding: "4px 10px", background: `${proj.color}12`, border: `1px solid ${proj.color}30`, borderRadius: 6, fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: proj.color }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>

      {/* ═══ SKILLS ═══ */}
      <Section id="skills" style={{ padding: "100px 8%", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          {/* 3D cube */}
          <FadeIn direction="right">
            <div style={{ height: 440, position: "relative" }}>
              <SkillsCube />
              {/* Floating tech labels */}
              {["HTML5", "CSS3", "JS", "React", "MongoDB", "Node"].map((t, i) => (
                <motion.div key={t}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3 + i * 0.4, repeat: Infinity, delay: i * 0.3 }}
                  style={{
                    position: "absolute",
                    top: `${15 + (i % 3) * 28}%`,
                    left: i % 2 === 0 ? "5%" : "auto",
                    right: i % 2 !== 0 ? "5%" : "auto",
                    padding: "6px 12px",
                    background: "rgba(2,11,20,0.9)",
                    border: "1px solid rgba(0,245,196,0.2)",
                    borderRadius: 8,
                    fontFamily: "'JetBrains Mono',monospace",
                    fontSize: 11,
                    color: "#00f5c4",
                    backdropFilter: "blur(10px)",
                  }}>
                  {t}
                </motion.div>
              ))}
            </div>
          </FadeIn>

          {/* Skill bars */}
          <div>
            <SectionTitle label="Tech Stack" title="My" accent="Skills" />
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {DATA.skills.map((skill, i) => (
                <FadeIn key={skill.name} delay={i * 0.06}>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
                      <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: "#e2e8f0" }}>{skill.name}</span>
                      <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: skill.color }}>{skill.level}%</span>
                    </div>
                    <div style={{ height: 5, background: "rgba(255,255,255,0.05)", borderRadius: 99, overflow: "hidden" }}>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                        style={{ height: "100%", background: `linear-gradient(90deg,${skill.color},${skill.color}80)`, borderRadius: 99, boxShadow: `0 0 8px ${skill.color}60` }}
                      />
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ═══ EDUCATION ═══ */}
      <Section id="education" style={{ padding: "80px 8%", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <SectionTitle label="Academic" title="My" accent="Education" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: 20 }}>
            {DATA.education.map((edu, i) => (
              <FadeIn key={edu.degree} delay={i * 0.12}>
                <motion.div whileHover={{ y: -6, borderColor: "rgba(0,245,196,0.4)" }} transition={{ type: "spring", stiffness: 200 }}
                  style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "24px 22px", position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg,#00f5c4,transparent)" }} />
                  <div style={{ fontSize: 28, marginBottom: 12 }}>🎓</div>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 15, color: "#e2e8f0", marginBottom: 8, lineHeight: 1.4 }}>{edu.degree}</div>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: "#00f5c4", marginBottom: 6 }}>{edu.school}</div>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#64748b" }}>{edu.year}</div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>

      {/* ═══ CONTACT ═══ */}
      <Section id="contact" style={{ padding: "100px 8%", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
          {/* Left */}
          <div>
            <SectionTitle label="Get In Touch" title="Let's" accent="Connect" />
            <FadeIn delay={0.15}>
              <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13.5, color: "#64748b", lineHeight: 1.9, marginBottom: 40 }}>
                I'm currently open to new opportunities and collaborations. Whether you have a project in mind, a question, or just want to say hi — my inbox is always open!
              </p>
            </FadeIn>
            <FadeIn delay={0.25}>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {[
                  { icon: "📧", label: "Email", val: DATA.email, href: `mailto:${DATA.email}` },
                  { icon: "📱", label: "Phone", val: DATA.phone, href: `tel:${DATA.phone}` },
                  { icon: "📍", label: "Location", val: DATA.location, href: "#" },
                  { icon: "💼", label: "LinkedIn", val: "abdul-qadir-266185285", href: DATA.linkedin },
                ].map(({ icon, label, val, href }) => (
                  <motion.a key={label} href={href} target="_blank" rel="noreferrer" whileHover={{ x: 6 }}
                    style={{ display: "flex", gap: 16, alignItems: "center", padding: "16px 20px", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, textDecoration: "none", transition: "border-color 0.3s" }}>
                    <span style={{ fontSize: 20 }}>{icon}</span>
                    <div>
                      <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, color: "#00f5c4", letterSpacing: 3, textTransform: "uppercase" }}>{label}</div>
                      <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: "#e2e8f0", marginTop: 2 }}>{val}</div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Contact form */}
          <FadeIn delay={0.2} direction="left">
            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(0,245,196,0.15)", borderRadius: 24, padding: "40px 36px", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg,#00f5c4,#f97316,transparent)" }} />
              <AnimatePresence>
                {sent && (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                    style={{ position: "absolute", inset: 0, background: "rgba(2,11,20,0.95)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, zIndex: 10, borderRadius: 24 }}>
                    <motion.div animate={{ scale: [0, 1.3, 1] }} transition={{ duration: 0.5 }}
                      style={{ width: 60, height: 60, borderRadius: "50%", background: "rgba(0,245,196,0.1)", border: "2px solid #00f5c4", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>
                      ✓
                    </motion.div>
                    <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 18, color: "#00f5c4" }}>Message Sent!</div>
                    <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: "#64748b" }}>I'll get back to you soon.</div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleContact} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {[
                  { key: "name", label: "Your Name", placeholder: "John Doe", type: "text" },
                  { key: "email", label: "Email Address", placeholder: "john@example.com", type: "email" },
                ].map(({ key, label, placeholder, type }) => (
                  <div key={key}>
                    <label style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: "#00f5c4", letterSpacing: 3, textTransform: "uppercase", display: "block", marginBottom: 8 }}>{label}</label>
                    <input type={type} placeholder={placeholder} required
                      value={contactForm[key]} onChange={(e) => setContactForm(f => ({ ...f, [key]: e.target.value }))}
                      style={{ width: "100%", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(0,245,196,0.15)", borderRadius: 10, padding: "13px 16px", color: "#e2e8f0", fontFamily: "'JetBrains Mono',monospace", fontSize: 13, outline: "none" }} />
                  </div>
                ))}
                <div>
                  <label style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: "#00f5c4", letterSpacing: 3, textTransform: "uppercase", display: "block", marginBottom: 8 }}>Message</label>
                  <textarea placeholder="Hey Abdul, I'd love to work with you on..." required rows={5}
                    value={contactForm.message} onChange={(e) => setContactForm(f => ({ ...f, message: e.target.value }))}
                    style={{ width: "100%", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(0,245,196,0.15)", borderRadius: 10, padding: "13px 16px", color: "#e2e8f0", fontFamily: "'JetBrains Mono',monospace", fontSize: 13, outline: "none", resize: "vertical" }} />
                </div>
                <motion.button type="submit" whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(0,245,196,0.35)" }} whileTap={{ scale: 0.98 }}
                  style={{ padding: "15px", background: "linear-gradient(135deg,#00f5c4,#0891b2)", border: "none", borderRadius: 10, color: "#020b14", fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 14, letterSpacing: 2, textTransform: "uppercase" }}>
                  Send Message →
                </motion.button>
              </form>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* ═══ FOOTER ═══ */}
      <footer style={{ padding: "40px 8%", borderTop: "1px solid rgba(0,245,196,0.1)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16, position: "relative", zIndex: 1 }}>
        <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 20, color: "#00f5c4" }}>
          AQ<span style={{ color: "#f97316" }}>.</span>
        </div>
        <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#64748b", letterSpacing: 1 }}>
          © 2025 Abdul Qadir · Built with React & Three.js
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {[["GH", DATA.github, "#f97316"], ["LI", DATA.linkedin, "#0077b5"], ["IG", DATA.instagram, "#e1306c"]].map(([l, h, c]) => (
            <motion.a key={l} href={h} target="_blank" rel="noreferrer" whileHover={{ y: -3, color: c }}
              style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: "#64748b", textDecoration: "none" }}>{l}</motion.a>
          ))}
        </div>
      </footer>
    </div>
  );
}