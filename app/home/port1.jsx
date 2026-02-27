"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useScroll, useSpring, useTransform, AnimatePresence } from "framer-motion";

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
  about: `I'm a passionate Software Developer based in Delhi, India, with a BCA in Computer Science from Teerthanker Mahaveer University. I specialize in building responsive, user-friendly web applications using the MERN stack.\n\nCurrently working at ZNSoftech Pvt Ltd., where I've optimized front-end performance by 25% and improved user engagement by 15% through UI/UX collaboration. I believe in clean code, seamless experiences, and never stopping learning.`,
  skills: [
    { name: "React.js", level: 92, color: "#61dafb" },
    { name: "JavaScript", level: 90, color: "#f7df1e" },
    { name: "Node.js", level: 85, color: "#68a063" },
    { name: "HTML / CSS", level: 95, color: "#e34c26" },
    { name: "MongoDB", level: 80, color: "#4db33d" },
    { name: "Next.js", level: 75, color: "#a0aec0" },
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
      color: "#7c3aed",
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
      color: "#ec4899",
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
      color: "#7c3aed",
      icon: "🖥",
    },
    {
      title: "Food Order Website",
      tech: ["React.js", "Node.js", "MongoDB", "Express"],
      desc: "Full-stack MERN food ordering platform with category browsing, cart management, search functionality & checkout flow.",
      github: "https://github.com/qadir077",
      color: "#ec4899",
      icon: "🍔",
    },
    {
      title: "Netflix Clone",
      tech: ["JavaScript", "HTML", "CSS"],
      desc: "Netflix UI clone built to deepen front-end skills, featuring a responsive layout and dynamic content rendering.",
      github: "https://github.com/qadir077/Netflix-clone",
      color: "#3b82f6",
      icon: "🎬",
    },
    {
      title: "Sabin Plastic",
      tech: ["HTML", "SCSS", "CSS"],
      desc: "Professional signage & plastics company website built with modern SCSS architecture and clean responsive layout.",
      github: "https://github.com/qadir077/sabin-plastic",
      color: "#10b981",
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
   HERO 3D SCENE - Galaxy + DNA Helix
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
      renderer.shadowMap.enabled = true;
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 200);
      camera.position.set(0, 0, 8);

      // ── Central crystal polyhedron
      const crystalGroup = new THREE.Group();
      const crystal1 = new THREE.Mesh(
        new THREE.OctahedronGeometry(1.8, 0),
        new THREE.MeshPhysicalMaterial({ color: 0x0d0d1a, emissive: 0x120044, metalness: 1, roughness: 0, transmission: 0.3, thickness: 1.5, transparent: true, opacity: 0.85 })
      );
      crystalGroup.add(crystal1);

      // Inner glowing core
      const innerCore = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.9, 1),
        new THREE.MeshBasicMaterial({ color: 0x7c3aed, transparent: true, opacity: 0.6 })
      );
      crystalGroup.add(innerCore);

      // Wire shell layers
      [1.82, 2.1, 2.5].forEach((s, i) => {
        const colors = [0x7c3aed, 0x3b82f6, 0xec4899];
        const wire = new THREE.Mesh(
          i === 0 ? new THREE.OctahedronGeometry(s, 0) : new THREE.IcosahedronGeometry(s, 1),
          new THREE.MeshBasicMaterial({ color: colors[i], wireframe: true, transparent: true, opacity: 0.18 - i * 0.04 })
        );
        crystalGroup.add(wire);
      });
      scene.add(crystalGroup);

      // ── DNA Helix
      const helixGroup = new THREE.Group();
      const helixPoints1 = [], helixPoints2 = [];
      const connectSpheres = [];
      for (let i = 0; i < 120; i++) {
        const t = i / 120;
        const angle = t * Math.PI * 8;
        const y = (t - 0.5) * 12;
        const r = 2.4;
        helixPoints1.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
        helixPoints2.push(new THREE.Vector3(Math.cos(angle + Math.PI) * r, y, Math.sin(angle + Math.PI) * r));
        if (i % 8 === 0) {
          const c1 = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), new THREE.MeshBasicMaterial({ color: 0x7c3aed }));
          c1.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
          const c2 = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), new THREE.MeshBasicMaterial({ color: 0xec4899 }));
          c2.position.set(Math.cos(angle + Math.PI) * r, y, Math.sin(angle + Math.PI) * r);
          connectSpheres.push(c1, c2);
          const mid = new THREE.Vector3().lerpVectors(c1.position, c2.position, 0.5);
          const connector = new THREE.Mesh(
            new THREE.CylinderGeometry(0.025, 0.025, c1.position.distanceTo(c2.position), 4),
            new THREE.MeshBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.5 })
          );
          connector.position.copy(mid);
          connector.lookAt(c2.position);
          connector.rotateX(Math.PI / 2);
          helixGroup.add(connector);
        }
      }
      connectSpheres.forEach(s => helixGroup.add(s));

      const mkTube = (pts, col) => {
        const curve = new THREE.CatmullRomCurve3(pts);
        const geo = new THREE.TubeGeometry(curve, 200, 0.028, 6, false);
        const mat = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.7 });
        return new THREE.Mesh(geo, mat);
      };
      helixGroup.add(mkTube(helixPoints1, 0x7c3aed));
      helixGroup.add(mkTube(helixPoints2, 0xec4899));
      helixGroup.scale.setScalar(0.48);
      helixGroup.position.x = 0;
      scene.add(helixGroup);

      // ── Particle galaxy
      const pCount = 1800;
      const pPos = new Float32Array(pCount * 3);
      const pColors = new Float32Array(pCount * 3);
      const pSizes = new Float32Array(pCount);
      const palette = [[0.486, 0.227, 0.929], [0.235, 0.510, 0.965], [0.925, 0.286, 0.600], [0.063, 0.725, 0.506]];
      for (let i = 0; i < pCount; i++) {
        const arm = i % 3;
        const armAngle = (arm / 3) * Math.PI * 2;
        const dist = 3.5 + Math.random() * 8;
        const angle = armAngle + dist * 0.35 + (Math.random() - 0.5) * 0.8;
        pPos[i * 3] = Math.cos(angle) * dist + (Math.random() - 0.5) * 1.2;
        pPos[i * 3 + 1] = (Math.random() - 0.5) * 2;
        pPos[i * 3 + 2] = Math.sin(angle) * dist + (Math.random() - 0.5) * 1.2;
        const c = palette[Math.floor(Math.random() * palette.length)];
        pColors[i * 3] = c[0]; pColors[i * 3 + 1] = c[1]; pColors[i * 3 + 2] = c[2];
        pSizes[i] = Math.random() * 0.04 + 0.015;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
      pGeo.setAttribute("color", new THREE.BufferAttribute(pColors, 3));
      pGeo.setAttribute("size", new THREE.BufferAttribute(pSizes, 1));
      const galaxy = new THREE.Points(pGeo, new THREE.PointsMaterial({ size: 0.04, vertexColors: true, transparent: true, opacity: 0.85 }));
      scene.add(galaxy);

      // ── Orbiting rings
      const rings = [];
      [
        { r: 3.0, tube: 0.018, col: 0x7c3aed, rx: 1.2, ry: 0.3, rz: 0 },
        { r: 3.8, tube: 0.012, col: 0x3b82f6, rx: -0.8, ry: 0.6, rz: 0.4 },
        { r: 4.5, tube: 0.008, col: 0xec4899, rx: 0.4, ry: -0.9, rz: 1.1 },
      ].forEach(({ r, tube, col, rx, ry, rz }) => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 8, 160), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.5 }));
        ring.rotation.set(rx, ry, rz);
        scene.add(ring);
        rings.push(ring);
      });

      // ── Floating energy orbs
      const orbs = [];
      [[3.5, 1.5, 2, 0x7c3aed], [-3, 2, -1.5, 0xec4899], [2, -2.5, 3, 0x3b82f6], [-2.5, -1, 2.5, 0x10b981]].forEach(([x, y, z, col]) => {
        const orb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.9 }));
        orb.position.set(x, y, z);
        orb.userData = { ox: x, oy: y, oz: z, speed: 0.5 + Math.random() };
        scene.add(orb);
        orbs.push(orb);
      });

      // ── Lights
      scene.add(new THREE.AmbientLight(0x060010, 4));
      const lights = [
        { col: 0x7c3aed, x: 5, y: 4, z: 4, i: 6 },
        { col: 0xec4899, x: -5, y: -3, z: 3, i: 5 },
        { col: 0x3b82f6, x: 0, y: -5, z: 2, i: 4 },
      ];
      const pointLights = lights.map(({ col, x, y, z, i }) => {
        const l = new THREE.PointLight(col, i, 20);
        l.position.set(x, y, z);
        scene.add(l);
        return l;
      });

      let mx = 0, my = 0;
      const onMM = (e) => { mx = (e.clientX / window.innerWidth - 0.5) * 2; my = (e.clientY / window.innerHeight - 0.5) * 2; };
      window.addEventListener("mousemove", onMM);

      let t = 0;
      const animate = () => {
        raf = requestAnimationFrame(animate);
        t += 0.007;

        crystalGroup.rotation.x += (my * 0.5 - crystalGroup.rotation.x) * 0.03;
        crystalGroup.rotation.y += (mx * 0.5 - crystalGroup.rotation.y) * 0.03;
        innerCore.rotation.y -= 0.02;
        innerCore.rotation.x += 0.015;

        helixGroup.rotation.y += 0.008;
        galaxy.rotation.y += 0.0015;
        galaxy.rotation.x += 0.0004;

        rings[0].rotation.z += 0.007;
        rings[1].rotation.z -= 0.005;
        rings[2].rotation.y += 0.004;
        rings[2].rotation.z += 0.003;

        orbs.forEach((orb, i) => {
          orb.position.x = orb.userData.ox + Math.sin(t * orb.userData.speed + i) * 0.6;
          orb.position.y = orb.userData.oy + Math.cos(t * orb.userData.speed * 0.7 + i) * 0.5;
        });

        pointLights[0].position.x = Math.sin(t) * 5;
        pointLights[0].position.z = Math.cos(t) * 5;
        pointLights[1].position.x = Math.cos(t * 0.8) * 5;
        pointLights[1].position.z = Math.sin(t * 0.8) * 4;

        renderer.render(scene, camera);
      };
      animate();

      const onResize = () => {
        if (!mount) return;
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
      if (renderer && mount) { try { mount.removeChild(renderer.domElement); } catch {} renderer.dispose(); }
      cleanup.then?.(fn => fn?.());
    };
  }, []);
  return <div ref={mountRef} style={{ width: "100%", height: "100%" }} />;
}

/* ─── Floating torus knot for skills ─── */
function SkillsScene() {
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
      camera.position.set(0, 0, 5);
      const group = new THREE.Group();

      // Main torus knot
      const knot = new THREE.Mesh(
        new THREE.TorusKnotGeometry(1.2, 0.35, 150, 16, 2, 3),
        new THREE.MeshPhysicalMaterial({ color: 0x0d0d1a, emissive: 0x200050, metalness: 1, roughness: 0.05, wireframe: false })
      );
      group.add(knot);

      const wireKnot = new THREE.Mesh(
        new THREE.TorusKnotGeometry(1.22, 0.36, 150, 16, 2, 3),
        new THREE.MeshBasicMaterial({ color: 0x7c3aed, wireframe: true, transparent: true, opacity: 0.35 })
      );
      group.add(wireKnot);

      // Orbiting spheres
      const orbData = [
        [0, 0x7c3aed, 2.5, 0.12],
        [2.09, 0x3b82f6, 2.8, 0.1],
        [4.19, 0xec4899, 2.6, 0.11],
        [1.05, 0x10b981, 3.0, 0.09],
        [3.14, 0xf59e0b, 2.7, 0.1],
        [5.24, 0x06b6d4, 2.9, 0.08],
      ];
      const orbMeshes = orbData.map(([startAngle, col, rad, size]) => {
        const s = new THREE.Mesh(new THREE.SphereGeometry(size, 16, 16), new THREE.MeshBasicMaterial({ color: col }));
        s.userData = { angle: startAngle, radius: rad, speed: 0.012 + Math.random() * 0.01, height: (Math.random() - 0.5) * 2 };
        group.add(s);
        return s;
      });

      // Particle ring
      const ringPts = new Float32Array(400 * 3);
      const ringCols = new Float32Array(400 * 3);
      const ringPalette = [[0.486, 0.227, 0.929], [0.235, 0.510, 0.965], [0.925, 0.286, 0.600]];
      for (let i = 0; i < 400; i++) {
        const a = (i / 400) * Math.PI * 2;
        const r = 3.5 + (Math.random() - 0.5) * 0.5;
        ringPts[i * 3] = Math.cos(a) * r;
        ringPts[i * 3 + 1] = (Math.random() - 0.5) * 0.5;
        ringPts[i * 3 + 2] = Math.sin(a) * r;
        const c = ringPalette[i % 3];
        ringCols[i * 3] = c[0]; ringCols[i * 3 + 1] = c[1]; ringCols[i * 3 + 2] = c[2];
      }
      const ringGeo = new THREE.BufferGeometry();
      ringGeo.setAttribute("position", new THREE.BufferAttribute(ringPts, 3));
      ringGeo.setAttribute("color", new THREE.BufferAttribute(ringCols, 3));
      const particleRing = new THREE.Points(ringGeo, new THREE.PointsMaterial({ size: 0.04, vertexColors: true, transparent: true, opacity: 0.7 }));
      group.add(particleRing);
      scene.add(group);

      scene.add(new THREE.AmbientLight(0x060010, 3));
      const l1 = new THREE.PointLight(0x7c3aed, 6, 15); l1.position.set(4, 4, 3); scene.add(l1);
      const l2 = new THREE.PointLight(0xec4899, 5, 15); l2.position.set(-4, -3, 2); scene.add(l2);
      const l3 = new THREE.PointLight(0x3b82f6, 4, 12); l3.position.set(0, -4, 4); scene.add(l3);

      let t = 0;
      const animate = () => {
        raf = requestAnimationFrame(animate);
        t += 0.01;
        knot.rotation.x += 0.006;
        knot.rotation.y += 0.008;
        wireKnot.rotation.copy(knot.rotation);
        particleRing.rotation.y -= 0.005;
        orbMeshes.forEach(orb => {
          orb.userData.angle += orb.userData.speed;
          orb.position.x = Math.cos(orb.userData.angle) * orb.userData.radius;
          orb.position.z = Math.sin(orb.userData.angle) * orb.userData.radius;
          orb.position.y = Math.sin(orb.userData.angle * 0.5) * orb.userData.height;
        });
        l1.position.x = Math.sin(t) * 4; l1.position.z = Math.cos(t) * 4;
        renderer.render(scene, camera);
      };
      animate();
    };
    init();
    return () => {
      cancelAnimationFrame(raf);
      const mount = mountRef.current;
      if (renderer && mount) { try { mount.removeChild(renderer.domElement); } catch {} renderer.dispose(); }
    };
  }, []);
  return <div ref={mountRef} style={{ width: "100%", height: "100%" }} />;
}

/* ─── About 3D floating dodecahedron ─── */
function AboutScene() {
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
      camera.position.set(0, 0, 5);
      const group = new THREE.Group();

      const dodeca = new THREE.Mesh(
        new THREE.DodecahedronGeometry(1.6, 0),
        new THREE.MeshPhysicalMaterial({ color: 0x0a0014, emissive: 0x180038, metalness: 1, roughness: 0.08 })
      );
      group.add(dodeca);

      [1.62, 1.9, 2.2].forEach((s, i) => {
        const geo = i === 0 ? new THREE.DodecahedronGeometry(s, 0) : i === 1 ? new THREE.IcosahedronGeometry(s, 1) : new THREE.OctahedronGeometry(s, 0);
        const colors = [0x7c3aed, 0xec4899, 0x3b82f6];
        group.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: colors[i], wireframe: true, transparent: true, opacity: 0.22 - i * 0.05 })));
      });

      // Floating code symbols as small planes
      const symbolData = [[1.8, 0.8, 0, "</>"], [1.5, -1.2, 1, "{ }"], [-1.9, 0.3, 0.5, "()"], [-1.4, 1.4, -1, "=>"]];
      symbolData.forEach(([x, y, z]) => {
        const s = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), new THREE.MeshBasicMaterial({ color: 0x7c3aed, transparent: true, opacity: 0.8 }));
        s.position.set(x, y, z);
        group.add(s);
      });

      scene.add(group);
      scene.add(new THREE.AmbientLight(0x060010, 3));
      const l1 = new THREE.PointLight(0x7c3aed, 6, 14); l1.position.set(4, 3, 4); scene.add(l1);
      const l2 = new THREE.PointLight(0xec4899, 4, 12); l2.position.set(-4, -2, 2); scene.add(l2);

      let mx = 0, my = 0;
      const onMM = (e) => { mx = (e.clientX / window.innerWidth - 0.5) * 2; my = (e.clientY / window.innerHeight - 0.5) * 2; };
      window.addEventListener("mousemove", onMM);

      let t = 0;
      const animate = () => {
        raf = requestAnimationFrame(animate);
        t += 0.008;
        group.rotation.x += (my * 0.3 - group.rotation.x) * 0.03;
        group.rotation.y += (mx * 0.3 - group.rotation.y) * 0.03;
        dodeca.rotation.y += 0.003;
        renderer.render(scene, camera);
      };
      animate();
      return () => window.removeEventListener("mousemove", onMM);
    };
    const cleanup = init();
    return () => {
      cancelAnimationFrame(raf);
      const mount = mountRef.current;
      if (renderer && mount) { try { mount.removeChild(renderer.domElement); } catch {} renderer.dispose(); }
      cleanup.then?.(fn => fn?.());
    };
  }, []);
  return <div ref={mountRef} style={{ width: "100%", height: "100%" }} />;
}

/* ═══════════════════════════════════════════════════════
   CUSTOM CURSOR
═══════════════════════════════════════════════════════ */
function Cursor() {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const trailRef = useRef(null);
  const pos = useRef({ x: -200, y: -200 });
  const curr = useRef({ x: -200, y: -200 });
  const outer = useRef({ x: -200, y: -200 });
  useEffect(() => {
    const move = (e) => { pos.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener("mousemove", move);
    let raf;
    const loop = () => {
      outer.current.x += (pos.current.x - outer.current.x) * 0.08;
      outer.current.y += (pos.current.y - outer.current.y) * 0.08;
      curr.current.x += (pos.current.x - curr.current.x) * 0.25;
      curr.current.y += (pos.current.y - curr.current.y) * 0.25;
      if (outerRef.current) outerRef.current.style.transform = `translate(${outer.current.x - 24}px, ${outer.current.y - 24}px)`;
      if (innerRef.current) innerRef.current.style.transform = `translate(${pos.current.x - 4}px, ${pos.current.y - 4}px)`;
      if (trailRef.current) trailRef.current.style.transform = `translate(${curr.current.x - 14}px, ${curr.current.y - 14}px)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <>
      <div ref={outerRef} style={{ position: "fixed", top: 0, left: 0, width: 48, height: 48, border: "1px solid rgba(124,58,237,0.6)", borderRadius: "50%", pointerEvents: "none", zIndex: 9999, transition: "border-color 0.3s" }} />
      <div ref={trailRef} style={{ position: "fixed", top: 0, left: 0, width: 28, height: 28, border: "1px solid rgba(236,72,153,0.4)", borderRadius: "50%", pointerEvents: "none", zIndex: 9998 }} />
      <div ref={innerRef} style={{ position: "fixed", top: 0, left: 0, width: 8, height: 8, background: "#7c3aed", borderRadius: "50%", pointerEvents: "none", zIndex: 9999, boxShadow: "0 0 12px #7c3aed" }} />
    </>
  );
}

/* ═══════════════════════════════════════════════════════
   NOISE / GRAIN OVERLAY
═══════════════════════════════════════════════════════ */
function GrainOverlay() {
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 2, opacity: 0.025 }}>
      <svg width="100%" height="100%">
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   AURORA BACKGROUND
═══════════════════════════════════════════════════════ */
function Aurora() {
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      <div style={{ position: "absolute", width: "60vw", height: "60vw", borderRadius: "50%", background: "radial-gradient(ellipse,rgba(124,58,237,0.08) 0%,transparent 70%)", top: "-20vw", right: "-10vw", animation: "auroraMove1 18s ease-in-out infinite alternate" }} />
      <div style={{ position: "absolute", width: "50vw", height: "50vw", borderRadius: "50%", background: "radial-gradient(ellipse,rgba(236,72,153,0.06) 0%,transparent 70%)", bottom: "-10vw", left: "-15vw", animation: "auroraMove2 22s ease-in-out infinite alternate" }} />
      <div style={{ position: "absolute", width: "40vw", height: "40vw", borderRadius: "50%", background: "radial-gradient(ellipse,rgba(59,130,246,0.06) 0%,transparent 70%)", top: "40%", left: "30%", animation: "auroraMove3 25s ease-in-out infinite alternate" }} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════════════════ */
const FadeIn = ({ children, delay = 0, direction = "up", className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: direction === "up" ? 50 : direction === "down" ? -50 : 0, x: direction === "left" ? 60 : direction === "right" ? -60 : 0 }}
    whileInView={{ opacity: 1, y: 0, x: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
  >{children}</motion.div>
);

const SectionTitle = ({ label, title, accent }) => (
  <FadeIn>
    <div style={{ marginBottom: "3.5rem" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
        <div style={{ width: 28, height: 1, background: "#7c3aed" }} />
        <span style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: 6, color: "#7c3aed", textTransform: "uppercase" }}>{label}</span>
      </div>
      <h2 style={{ fontSize: "clamp(2rem,4vw,3.2rem)", fontFamily: "'Syne',sans-serif", fontWeight: 800, color: "#f1f5f9", lineHeight: 1.1 }}>
        {title}{" "}<span style={{ background: "linear-gradient(135deg,#7c3aed,#ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{accent}</span>
      </h2>
      <div style={{ width: 50, height: 2, background: "linear-gradient(90deg,#7c3aed,#ec4899,transparent)", marginTop: 18, borderRadius: 2 }} />
    </div>
  </FadeIn>
);

/* ═══════════════════════════════════════════════════════
   MAIN EXPORT
═══════════════════════════════════════════════════════ */
export default function Page() {
  const [active, setActive] = useState("Home");
  const [typedText, setTypedText] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  const roles = ["Software Developer", "MERN Stack Developer", "React.js Enthusiast", "UI/UX Implementor"];
  const roleIdx = useRef(0);
  const charIdx = useRef(0);
  const deleting = useRef(false);

  useEffect(() => {
    const tick = () => {
      const role = roles[roleIdx.current];
      if (!deleting.current) {
        setTypedText(role.slice(0, charIdx.current + 1));
        charIdx.current++;
        if (charIdx.current === role.length) {
          deleting.current = true;
          setTimeout(() => {
            const del = setInterval(() => {
              setTypedText(r => r.slice(0, -1));
              charIdx.current--;
              if (charIdx.current === 0) { deleting.current = false; roleIdx.current = (roleIdx.current + 1) % roles.length; clearInterval(del); }
            }, 35);
          }, 1800);
        }
      }
    };
    const id = setInterval(tick, 85);
    return () => clearInterval(id);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setMenuOpen(false);
  };

  const handleContact = (e) => {
    e.preventDefault();
    setSent(true);
    setContactForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4500);
  };

  const NAV = ["Home", "About", "Experience", "Projects", "Skills", "Contact"];

  return (
    <div style={{ background: "#050008", minHeight: "100vh", color: "#f1f5f9", overflowX: "hidden", cursor: "none" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { cursor: none !important; background: #050008; }
        a, button { cursor: none !important; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #050008; }
        ::-webkit-scrollbar-thumb { background: linear-gradient(#7c3aed,#ec4899); border-radius: 3px; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes float { 0%,100%{transform:translateY(0) rotate(0deg)} 33%{transform:translateY(-18px) rotate(2deg)} 66%{transform:translateY(-8px) rotate(-1deg)} }
        @keyframes auroraMove1 { 0%{transform:translate(0,0) scale(1)} 100%{transform:translate(-8vw,6vw) scale(1.2)} }
        @keyframes auroraMove2 { 0%{transform:translate(0,0) scale(1)} 100%{transform:translate(10vw,-8vw) scale(1.15)} }
        @keyframes auroraMove3 { 0%{transform:translate(0,0) scale(1)} 100%{transform:translate(-6vw,10vw) scale(0.9)} }
        @keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
        @keyframes spinSlow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes scanline { 0%{transform:translateY(-100%)} 100%{transform:translateY(100vh)} }
        .blink { animation: blink 1s step-end infinite; }
        .float-anim { animation: float 6s ease-in-out infinite; }
        .shimmer-text { background: linear-gradient(90deg,#7c3aed 0%,#ec4899 25%,#3b82f6 50%,#ec4899 75%,#7c3aed 100%); background-size: 200% auto; -webkit-background-clip: text; -webkit-text-fill-color: transparent; animation: shimmer 4s linear infinite; }
        input:focus, textarea:focus { border-color: rgba(124,58,237,0.7) !important; box-shadow: 0 0 0 3px rgba(124,58,237,0.1) !important; outline: none; }
        @media(max-width:768px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .about-grid { grid-template-columns: 1fr !important; }
          .skills-grid { grid-template-columns: 1fr !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
          .nav-links { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          .hero-scene { height: 50vw !important; min-height: 280px !important; }
          .section-pad { padding: 70px 5% !important; }
        }
        @media(max-width:480px) {
          .section-pad { padding: 60px 4% !important; }
          .hero-scene { display: none !important; }
          .stats-row { gap: 20px !important; }
        }
      `}</style>

      <Cursor />
      <Aurora />
      <GrainOverlay />

      {/* Scanline */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 3, overflow: "hidden", opacity: 0.018 }}>
        <div style={{ position: "absolute", width: "100%", height: 2, background: "rgba(124,58,237,0.8)", animation: "scanline 10s linear infinite" }} />
      </div>

      {/* Grid */}
      <div style={{ position: "fixed", inset: 0, backgroundImage: "linear-gradient(rgba(124,58,237,0.02) 1px,transparent 1px),linear-gradient(90deg,rgba(124,58,237,0.02) 1px,transparent 1px)", backgroundSize: "80px 80px", pointerEvents: "none", zIndex: 1 }} />

      {/* Progress bar */}
      <motion.div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg,#7c3aed,#ec4899,#3b82f6)", scaleX, transformOrigin: "0%", zIndex: 1000 }} />

      {/* ═══ NAV ═══ */}
      <motion.nav initial={{ y: -90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 500, padding: "0 6%", height: 72, display: "flex", alignItems: "center", justifyContent: "space-between", backdropFilter: "blur(24px)", background: "rgba(5,0,8,0.8)", borderBottom: "1px solid rgba(124,58,237,0.12)" }}>
        <motion.div onClick={() => scrollTo("Home")} whileHover={{ scale: 1.05 }} style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 24, cursor: "none", display: "flex", alignItems: "center", gap: 1 }}>
          <span style={{ background: "linear-gradient(135deg,#7c3aed,#ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>AQ</span>
          <span style={{ color: "#3b82f6", fontSize: 28, lineHeight: 1 }}>.</span>
        </motion.div>

        <div className="nav-links" style={{ display: "flex", gap: 36, alignItems: "center" }}>
          {NAV.map((item) => (
            <button key={item} onClick={() => scrollTo(item.toLowerCase())}
              style={{ background: "none", border: "none", color: active === item ? "#a78bfa" : "rgba(241,245,249,0.4)", fontFamily: "'JetBrains Mono',monospace", fontSize: 11.5, letterSpacing: 1.5, position: "relative", transition: "color 0.3s", padding: "4px 0" }}>
              {active === item && <motion.span layoutId="nav-active" style={{ position: "absolute", bottom: -3, left: 0, right: 0, height: 1.5, background: "linear-gradient(90deg,#7c3aed,#ec4899)", borderRadius: 1 }} />}
              {item}
            </button>
          ))}
          <motion.a href={DATA.github} target="_blank" rel="noreferrer" whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(124,58,237,0.4)" }}
            style={{ padding: "8px 20px", border: "1px solid rgba(124,58,237,0.5)", borderRadius: 8, fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#a78bfa", textDecoration: "none", letterSpacing: 1 }}>
            GitHub ↗
          </motion.a>
        </div>

        {/* Mobile menu btn */}
        <button className="mobile-menu-btn" onClick={() => setMenuOpen(v => !v)} style={{ display: "none", background: "none", border: "1px solid rgba(124,58,237,0.4)", borderRadius: 8, padding: "8px 10px", flexDirection: "column", gap: 4, cursor: "none" }}>
          {[0,1,2].map(i => <div key={i} style={{ width: 20, height: 1.5, background: "#a78bfa", borderRadius: 1 }} />)}
        </button>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            style={{ position: "fixed", top: 72, left: 0, right: 0, background: "rgba(5,0,8,0.97)", backdropFilter: "blur(30px)", zIndex: 490, padding: "24px 6%", display: "flex", flexDirection: "column", gap: 0, borderBottom: "1px solid rgba(124,58,237,0.15)" }}>
            {NAV.map((item, i) => (
              <motion.button key={item} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.06 }}
                onClick={() => scrollTo(item.toLowerCase())}
                style={{ background: "none", border: "none", color: active === item ? "#a78bfa" : "rgba(241,245,249,0.6)", fontFamily: "'JetBrains Mono',monospace", fontSize: 13, letterSpacing: 2, padding: "14px 0", textAlign: "left", borderBottom: "1px solid rgba(124,58,237,0.06)" }}>
                {item}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ HERO ═══ */}
      <section id="home" style={{ minHeight: "100vh", position: "relative", zIndex: 10 }}>
        <div className="hero-grid" style={{ minHeight: "100vh", display: "grid", gridTemplateColumns: "1fr 1fr", alignItems: "center", padding: "0 7%", paddingTop: 72, gap: 40 }}>
          {/* Left */}
          <motion.div initial={{ opacity: 0, x: -70 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
              style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "8px 18px", background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.3)", borderRadius: 99, marginBottom: 28 }}>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#10b981", boxShadow: "0 0 10px #10b981", animation: "blink 2s infinite" }} />
              <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#a78bfa", letterSpacing: 2 }}>Available for opportunities</span>
            </motion.div>

            <h1 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, lineHeight: 1.04, marginBottom: 18 }}>
              <span style={{ display: "block", fontSize: "clamp(1.6rem,3.5vw,2.6rem)", color: "rgba(241,245,249,0.6)", fontWeight: 400, letterSpacing: 1 }}>Hello World, I'm</span>
              <span className="shimmer-text" style={{ display: "block", fontSize: "clamp(3rem,6.5vw,5.8rem)", letterSpacing: -2, lineHeight: 1 }}>Abdul Qadir</span>
            </h1>

            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "clamp(0.9rem,1.8vw,1.2rem)", color: "#94a3b8", marginBottom: 28, minHeight: 34, display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ color: "#7c3aed", fontWeight: 600 }}>&gt;</span>
              <span style={{ color: "#a78bfa" }}>{typedText}</span>
              <span className="blink" style={{ color: "#ec4899", fontWeight: 300 }}>|</span>
            </div>

            <p style={{ fontSize: "clamp(13px,1.4vw,15px)", color: "#475569", lineHeight: 1.9, maxWidth: 500, marginBottom: 40, fontFamily: "'JetBrains Mono',monospace" }}>
              {DATA.tagline}
            </p>

            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 44 }}>
              <motion.button onClick={() => scrollTo("projects")} whileHover={{ scale: 1.04, boxShadow: "0 0 40px rgba(124,58,237,0.5)" }} whileTap={{ scale: 0.97 }}
                style={{ padding: "14px 34px", background: "linear-gradient(135deg,#7c3aed,#ec4899)", border: "none", borderRadius: 10, color: "#fff", fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: 1.5, textTransform: "uppercase" }}>
                View Projects
              </motion.button>
              <motion.button onClick={() => scrollTo("contact")} whileHover={{ scale: 1.04, borderColor: "rgba(124,58,237,0.8)", boxShadow: "0 0 30px rgba(124,58,237,0.2)" }} whileTap={{ scale: 0.97 }}
                style={{ padding: "14px 34px", background: "transparent", border: "1.5px solid rgba(124,58,237,0.4)", borderRadius: 10, color: "#a78bfa", fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: 1.5, textTransform: "uppercase", transition: "all 0.3s" }}>
                Hire Me
              </motion.button>
            </div>

            <div className="stats-row" style={{ display: "flex", gap: 36, flexWrap: "wrap" }}>
              {[{ n: "10+", l: "Projects" }, { n: "1+", l: "Years Exp" }, { n: "12+", l: "Technologies" }].map(({ n, l }) => (
                <div key={l} style={{ position: "relative" }}>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(24px,3vw,36px)", background: "linear-gradient(135deg,#7c3aed,#ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{n}</div>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: "#475569", letterSpacing: 3, textTransform: "uppercase", marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right 3D */}
          <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="hero-scene" style={{ height: "75vh", position: "relative" }}>
            <HeroScene />
            {/* Floating tech badges */}
            {[
              { text: "React.js", top: "8%", right: "4%", col: "#61dafb", d: 0.9 },
              { text: "Node.js", top: "52%", right: "-3%", col: "#68a063", d: 1.1 },
              { text: "MongoDB", bottom: "15%", left: "2%", col: "#4db33d", d: 1.3 },
              { text: "TypeScript", top: "28%", left: "0%", col: "#3178c6", d: 1.5 },
            ].map(({ text, col, d, ...pos }) => (
              <motion.div key={text} initial={{ opacity: 0, scale: 0, rotate: -10 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: d, type: "spring", stiffness: 180 }}
                style={{ position: "absolute", ...pos, padding: "8px 16px", background: "rgba(5,0,8,0.88)", border: `1px solid ${col}35`, borderRadius: 10, fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: col, backdropFilter: "blur(14px)", boxShadow: `0 0 20px ${col}15`, animation: `float ${4 + d}s ease-in-out infinite`, animationDelay: `${d * 0.3}s` }}>
                {text}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2.5, repeat: Infinity }}
          style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, zIndex: 10 }}>
          <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, color: "#334155", letterSpacing: 4, textTransform: "uppercase" }}>Scroll</span>
          <div style={{ width: 1, height: 48, background: "linear-gradient(to bottom,#7c3aed,rgba(124,58,237,0))" }} />
          <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#7c3aed", boxShadow: "0 0 8px #7c3aed" }} />
        </motion.div>
      </section>

      {/* ═══ ABOUT ═══ */}
      <section id="about" className="section-pad" style={{ padding: "110px 7%", position: "relative", zIndex: 10 }}>
        <div className="about-grid" style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          {/* 3D object */}
          <FadeIn direction="right">
            <div className="hero-scene" style={{ height: 460, position: "relative" }}>
              <AboutScene />
              {/* Info cards around the 3D */}
              {[
                { label: "🎓 Education", val: "BCA – TMU 2024", top: "5%", left: "0" },
                { label: "💼 Currently", val: "ZNSoftech", bottom: "5%", right: "0" },
                { label: "📍 Location", val: "Delhi, India", top: "50%", left: "-2%" },
              ].map(({ label, val, ...pos }) => (
                <motion.div key={label} initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 180, delay: 0.3 }}
                  style={{ position: "absolute", ...pos, padding: "10px 16px", background: "rgba(5,0,8,0.9)", border: "1px solid rgba(124,58,237,0.25)", borderRadius: 12, fontFamily: "'JetBrains Mono',monospace", backdropFilter: "blur(14px)" }}>
                  <div style={{ fontSize: 10, color: "#7c3aed", letterSpacing: 2, marginBottom: 3 }}>{label}</div>
                  <div style={{ fontSize: 12, color: "#f1f5f9" }}>{val}</div>
                </motion.div>
              ))}
            </div>
          </FadeIn>

          {/* Text */}
          <div>
            <SectionTitle label="About Me" title="Who I" accent="Really Am" />
            <FadeIn delay={0.1}>
              {DATA.about.split("\n\n").map((para, i) => (
                <p key={i} style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "clamp(12px,1.3vw,14px)", color: "#64748b", lineHeight: 2, marginBottom: 20 }}>{para}</p>
              ))}
            </FadeIn>
            <FadeIn delay={0.2}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 28 }}>
                {[
                  { label: "Email", val: "kadirfaziyaan567@..." },
                  { label: "Phone", val: "+91 84760 66091" },
                  { label: "Currently", val: "ZNSoftech Pvt Ltd." },
                  { label: "Learning", val: "Next.js · Golang · PHP" },
                  { label: "Languages", val: "English · Hindi · Urdu" },
                  { label: "Degree", val: "BCA – Computer Science" },
                ].map(({ label, val }) => (
                  <motion.div key={label} whileHover={{ borderColor: "rgba(124,58,237,0.4)", background: "rgba(124,58,237,0.06)" }} transition={{ duration: 0.2 }}
                    style={{ padding: "13px 15px", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 10, transition: "all 0.2s" }}>
                    <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, color: "#7c3aed", letterSpacing: 3, textTransform: "uppercase", marginBottom: 5 }}>{label}</div>
                    <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: "#cbd5e1" }}>{val}</div>
                  </motion.div>
                ))}
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
                {[["GH", DATA.github, "#7c3aed"], ["LI", DATA.linkedin, "#3b82f6"], ["IG", DATA.instagram, "#ec4899"]].map(([l, h, col]) => (
                  <motion.a key={l} href={h} target="_blank" rel="noreferrer" whileHover={{ scale: 1.12, y: -4, boxShadow: `0 8px 20px ${col}30` }}
                    style={{ width: 44, height: 44, borderRadius: 10, border: `1px solid ${col}40`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 12, color: col, textDecoration: "none", background: `${col}10` }}>
                    {l}
                  </motion.a>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ═══ EXPERIENCE ═══ */}
      <section id="experience" className="section-pad" style={{ padding: "110px 7%", position: "relative", zIndex: 10 }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <SectionTitle label="Work History" title="My" accent="Experience" />
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: 24, top: 0, bottom: 0, width: 1, background: "linear-gradient(to bottom,#7c3aed,rgba(124,58,237,0.05))" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: 52 }}>
              {DATA.experience.map((exp, i) => (
                <FadeIn key={exp.company} delay={i * 0.15}>
                  <div style={{ paddingLeft: 68, position: "relative" }}>
                    <motion.div whileInView={{ scale: [0, 1.5, 1] }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.15 }}
                      style={{ position: "absolute", left: 17, top: 8, width: 15, height: 15, borderRadius: "50%", background: exp.color, boxShadow: `0 0 20px ${exp.color}`, border: "3px solid #050008" }} />
                    <motion.div whileHover={{ x: 8, boxShadow: `0 20px 60px ${exp.color}15` }} transition={{ type: "spring", stiffness: 300 }}
                      style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 18, padding: "30px 34px", borderLeft: `2px solid ${exp.color}60`, transition: "box-shadow 0.3s" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
                        <div>
                          <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(17px,2vw,21px)", color: "#f1f5f9" }}>{exp.role}</div>
                          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5, color: exp.color, marginTop: 5 }}>{exp.company} · {exp.location}</div>
                        </div>
                        <div style={{ padding: "7px 16px", background: `${exp.color}14`, border: `1px solid ${exp.color}40`, borderRadius: 99, fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: exp.color, whiteSpace: "nowrap" }}>
                          {exp.period}
                        </div>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
                        {exp.points.map((pt, j) => (
                          <motion.div key={j} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: j * 0.08 + 0.2 }}
                            style={{ display: "flex", gap: 12, fontFamily: "'JetBrains Mono',monospace", fontSize: "clamp(11.5px,1.2vw,13px)", color: "#64748b", lineHeight: 1.75 }}>
                            <span style={{ color: exp.color, flexShrink: 0, marginTop: 3, fontSize: 8 }}>◆</span>
                            {pt}
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ PROJECTS ═══ */}
      <section id="projects" className="section-pad" style={{ padding: "110px 7%", position: "relative", zIndex: 10 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <SectionTitle label="My Work" title="Featured" accent="Projects" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(290px,1fr))", gap: 24 }}>
            {DATA.projects.map((proj, i) => (
              <FadeIn key={proj.title} delay={i * 0.1}>
                <motion.div whileHover={{ y: -14, boxShadow: `0 40px 80px ${proj.color}20` }}
                  style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 22, padding: "34px 30px", display: "flex", flexDirection: "column", gap: 18, height: "100%", position: "relative", overflow: "hidden", transition: "box-shadow 0.4s" }}>
                  {/* Top accent */}
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,${proj.color},${proj.color}50,transparent)` }} />
                  {/* Corner glow */}
                  <div style={{ position: "absolute", top: -50, right: -50, width: 160, height: 160, borderRadius: "50%", background: `radial-gradient(circle,${proj.color}12,transparent 70%)`, pointerEvents: "none" }} />

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <motion.div whileHover={{ scale: 1.2, rotate: 5 }} style={{ fontSize: 38 }}>{proj.icon}</motion.div>
                    <a href={proj.github} target="_blank" rel="noreferrer">
                      <motion.div whileHover={{ scale: 1.08, color: "#a78bfa", borderColor: "rgba(124,58,237,0.5)" }} transition={{ duration: 0.2 }}
                        style={{ padding: "7px 15px", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, fontFamily: "'JetBrains Mono',monospace", fontSize: 10.5, color: "#475569", display: "flex", alignItems: "center", gap: 5, transition: "all 0.2s" }}>
                        ↗ Source
                      </motion.div>
                    </a>
                  </div>

                  <div>
                    <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(17px,2vw,21px)", color: "#f1f5f9", marginBottom: 10 }}>{proj.title}</div>
                    <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5, color: "#475569", lineHeight: 1.8 }}>{proj.desc}</p>
                  </div>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: "auto", paddingTop: 8 }}>
                    {proj.tech.map((t) => (
                      <span key={t} style={{ padding: "4px 11px", background: `${proj.color}10`, border: `1px solid ${proj.color}28`, borderRadius: 6, fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: proj.color }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SKILLS ═══ */}
      <section id="skills" className="section-pad" style={{ padding: "110px 7%", position: "relative", zIndex: 10 }}>
        <div className="skills-grid" style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <SectionTitle label="Tech Stack" title="My" accent="Skills" />
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {DATA.skills.map((skill, i) => (
                <FadeIn key={skill.name} delay={i * 0.055}>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                      <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5, color: "#cbd5e1" }}>{skill.name}</span>
                      <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: skill.color, fontWeight: 500 }}>{skill.level}%</span>
                    </div>
                    <div style={{ height: 5, background: "rgba(255,255,255,0.04)", borderRadius: 99, overflow: "hidden", position: "relative" }}>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.4, delay: i * 0.055, ease: [0.16, 1, 0.3, 1] }}
                        style={{ height: "100%", background: `linear-gradient(90deg,${skill.color},${skill.color}aa)`, borderRadius: 99, boxShadow: `0 0 12px ${skill.color}70`, position: "relative" }}
                      >
                        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: [0, 1, 0] }} viewport={{ once: true }} transition={{ duration: 1.5, delay: i * 0.055 }}
                          style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 20, background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.6))", borderRadius: 99 }} />
                      </motion.div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* 3D torus knot */}
          <FadeIn direction="left">
            <div className="hero-scene" style={{ height: 500, position: "relative" }}>
              <SkillsScene />
              {/* Orbiting labels */}
              {["React", "Node.js", "MongoDB", "Next.js", "TypeScript", "Python"].map((tech, i) => (
                <motion.div key={tech}
                  animate={{ y: [0, -10, 0], opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 3.5 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
                  style={{
                    position: "absolute",
                    top: `${10 + (i % 3) * 30}%`,
                    left: i % 2 === 0 ? `${3 + (i % 3) * 2}%` : "auto",
                    right: i % 2 !== 0 ? `${3 + (i % 3) * 2}%` : "auto",
                    padding: "7px 13px",
                    background: "rgba(5,0,8,0.92)",
                    border: "1px solid rgba(124,58,237,0.25)",
                    borderRadius: 9,
                    fontFamily: "'JetBrains Mono',monospace",
                    fontSize: 11,
                    color: "#a78bfa",
                    backdropFilter: "blur(12px)",
                  }}>{tech}</motion.div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══ EDUCATION ═══ */}
      <section id="education" className="section-pad" style={{ padding: "90px 7%", position: "relative", zIndex: 10 }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <SectionTitle label="Academic" title="My" accent="Education" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))", gap: 22 }}>
            {DATA.education.map((edu, i) => (
              <FadeIn key={edu.degree} delay={i * 0.12}>
                <motion.div whileHover={{ y: -8, borderColor: "rgba(124,58,237,0.4)", boxShadow: "0 20px 60px rgba(124,58,237,0.1)" }} transition={{ type: "spring", stiffness: 200 }}
                  style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 18, padding: "26px 24px", position: "relative", overflow: "hidden", transition: "all 0.3s" }}>
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1.5, background: "linear-gradient(90deg,#7c3aed,#ec4899,transparent)" }} />
                  <div style={{ position: "absolute", bottom: -20, right: -20, width: 80, height: 80, borderRadius: "50%", background: "radial-gradient(circle,rgba(124,58,237,0.08),transparent 70%)", pointerEvents: "none" }} />
                  <div style={{ fontSize: 32, marginBottom: 14 }}>🎓</div>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: "clamp(14px,1.5vw,16px)", color: "#f1f5f9", marginBottom: 9, lineHeight: 1.45 }}>{edu.degree}</div>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: "#7c3aed", marginBottom: 7 }}>{edu.school}</div>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#334155" }}>{edu.year}</div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CONTACT ═══ */}
      <section id="contact" className="section-pad" style={{ padding: "110px 7%", position: "relative", zIndex: 10 }}>
        <div className="contact-grid" style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
          <div>
            <SectionTitle label="Get In Touch" title="Let's" accent="Connect" />
            <FadeIn delay={0.1}>
              <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: "clamp(12px,1.3vw,14px)", color: "#475569", lineHeight: 2, marginBottom: 44 }}>
                I'm currently open to new opportunities and collaborations. Whether you have a project in mind, a question, or just want to say hi — my inbox is always open!
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  { icon: "📧", label: "Email", val: DATA.email, href: `mailto:${DATA.email}` },
                  { icon: "📱", label: "Phone", val: DATA.phone, href: `tel:${DATA.phone}` },
                  { icon: "📍", label: "Location", val: DATA.location, href: "#" },
                  { icon: "💼", label: "LinkedIn", val: "in/abdul-qadir-266185285", href: DATA.linkedin },
                ].map(({ icon, label, val, href }) => (
                  <motion.a key={label} href={href} target="_blank" rel="noreferrer" whileHover={{ x: 8, borderColor: "rgba(124,58,237,0.35)" }} transition={{ duration: 0.2 }}
                    style={{ display: "flex", gap: 16, alignItems: "center", padding: "16px 20px", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 14, textDecoration: "none", transition: "all 0.25s" }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{icon}</div>
                    <div>
                      <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, color: "#7c3aed", letterSpacing: 3, textTransform: "uppercase", marginBottom: 3 }}>{label}</div>
                      <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: "#cbd5e1" }}>{val}</div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Form */}
          <FadeIn delay={0.2} direction="left">
            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(124,58,237,0.15)", borderRadius: 26, padding: "44px 40px", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1.5, background: "linear-gradient(90deg,#7c3aed,#ec4899,#3b82f6,transparent)" }} />
              <div style={{ position: "absolute", bottom: -60, right: -60, width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle,rgba(124,58,237,0.06),transparent 70%)", pointerEvents: "none" }} />

              <AnimatePresence>
                {sent && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    style={{ position: "absolute", inset: 0, background: "rgba(5,0,8,0.96)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, zIndex: 10, borderRadius: 26 }}>
                    <motion.div animate={{ scale: [0, 1.3, 1], rotate: [0, 10, 0] }} transition={{ duration: 0.6 }}
                      style={{ width: 72, height: 72, borderRadius: "50%", background: "linear-gradient(135deg,rgba(124,58,237,0.2),rgba(236,72,153,0.2))", border: "2px solid #7c3aed", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>
                      ✓
                    </motion.div>
                    <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 22, background: "linear-gradient(135deg,#7c3aed,#ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Message Sent!</div>
                    <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: "#475569" }}>I'll get back to you soon.</div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleContact} style={{ display: "flex", flexDirection: "column", gap: 22, position: "relative", zIndex: 1 }}>
                {[
                  { key: "name", label: "Your Name", placeholder: "John Doe", type: "text" },
                  { key: "email", label: "Email Address", placeholder: "john@example.com", type: "email" },
                ].map(({ key, label, placeholder, type }) => (
                  <div key={key}>
                    <label style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, color: "#7c3aed", letterSpacing: 4, textTransform: "uppercase", display: "block", marginBottom: 9 }}>{label}</label>
                    <input type={type} placeholder={placeholder} required value={contactForm[key]} onChange={(e) => setContactForm(f => ({ ...f, [key]: e.target.value }))}
                      style={{ width: "100%", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 11, padding: "14px 17px", color: "#f1f5f9", fontFamily: "'JetBrains Mono',monospace", fontSize: 13, transition: "all 0.3s" }} />
                  </div>
                ))}
                <div>
                  <label style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, color: "#7c3aed", letterSpacing: 4, textTransform: "uppercase", display: "block", marginBottom: 9 }}>Message</label>
                  <textarea placeholder="Hey Abdul, I'd love to collaborate on..." required rows={5} value={contactForm.message} onChange={(e) => setContactForm(f => ({ ...f, message: e.target.value }))}
                    style={{ width: "100%", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 11, padding: "14px 17px", color: "#f1f5f9", fontFamily: "'JetBrains Mono',monospace", fontSize: 13, resize: "vertical", transition: "all 0.3s" }} />
                </div>
                <motion.button type="submit" whileHover={{ scale: 1.02, boxShadow: "0 0 50px rgba(124,58,237,0.4)" }} whileTap={{ scale: 0.98 }}
                  style={{ padding: "16px", background: "linear-gradient(135deg,#7c3aed,#ec4899)", border: "none", borderRadius: 12, color: "#fff", fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 14, letterSpacing: 2, textTransform: "uppercase" }}>
                  Send Message →
                </motion.button>
              </form>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer style={{ padding: "40px 7%", borderTop: "1px solid rgba(124,58,237,0.1)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16, position: "relative", zIndex: 10 }}>
        <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 22 }}>
          <span style={{ background: "linear-gradient(135deg,#7c3aed,#ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>AQ</span>
          <span style={{ color: "#3b82f6" }}>.</span>
        </div>
        <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#1e293b", letterSpacing: 1 }}>
          © 2025 Abdul Qadir · Built with React, Three.js & Framer Motion
        </div>
        <div style={{ display: "flex", gap: 18 }}>
          {[["GitHub", DATA.github, "#7c3aed"], ["LinkedIn", DATA.linkedin, "#3b82f6"], ["Instagram", DATA.instagram, "#ec4899"]].map(([l, h, col]) => (
            <motion.a key={l} href={h} target="_blank" rel="noreferrer" whileHover={{ y: -3, color: col }}
              style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#334155", textDecoration: "none", transition: "color 0.3s" }}>{l}</motion.a>
          ))}
        </div>
      </footer>
    </div>
  );
}